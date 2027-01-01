---
title: "XON: Another Way to Write the XML Information Set"
date: 2027-01-01 13:40:00 -0700
categories: [XML, XON, Java, Signal]
---
There are a host of issues people have with XML, but one of the prominent ones from developers is that they do not
like having to retype the end tags. Those tags are only part of how XML is written down.

We usually say "XML" and mean the angle brackets. At a fundamental level, though, XML is a set of information, and the
angle brackets are just the standard way to write it down. The same information can also be SAX events, or a DOM.

So it should be possible to write it down some other way. [XON](https://xiantrimble.com/xon/), or XML Object Notation,
is an experiment to see what that looks like. It shows how XML could have an entirely different feel from a lexical
perspective, but still give access to the rich tool chain it provides. I have been working it out with Claude: build
something reasonable, react to it and go from there.

## So, what is the information set?

The W3C has a paper that defines just the information in an XML document, apart from the syntax. It is called the [XML
Information Set](https://www.w3.org/TR/xml-infoset/), and it lists eleven kinds of things: elements, attributes,
characters, comments, namespaces and so on. It even says that an information set can come from something other than
parsing an XML document.

That gave us a target. If a format can write down everything on that list, then it can stand in for XML.

## The same information, twice

Here is a reading list in XML:

```xml
<list name="Winter reading">
  <book id="dune" pages="412">
    <title>Dune</title>
    <note>Read the <em>appendices</em> too.</note>
  </book>
  <book id="solaris" pages="204">
    <title>Solaris</title>
  </book>
</list>
```

And here it is in XON:

```
list name="Winter reading" [
  book id="dune" pages="412" [
    title [ "Dune" ]
    note [ "Read the " em [ "appendices" ] " too." ]
  ]
  book id="solaris" pages="204" [
    title [ "Solaris" ]
  ]
]
```

An element is its name, then its attributes, then its children in square brackets. Text is always in quotes. There are
no end tags, so no name has to be written twice.

## What a program sees

Most Java code that works with XML never sees an angle bracket. It sees what the parser reports. For the note in that
list, both files give these SAX events:

```
startElement  note
characters    "Read the "
startElement  em
characters    "appendices"
endElement    em
characters    " too."
endElement    note
```

That is where XON gets attached. Its reader is a standard SAX `XMLReader`, so the code behind it doesn't have to
change:

```java
XMLReader reader = new XonReader();
reader.setContentHandler(handler);
reader.parse("list.xon");
```

## Running XSLT without any XML

XSLT is a good test, since a stylesheet is an XML document, too. This one picks out the short books:

```
xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform" [
  xsl:output omit-xml-declaration="yes"
  xsl:template match="/list" [
    ul [
      xsl:for-each select="book[@pages < 250]" [
        li [ xsl:value-of select="title" ]
      ]
    ]
  ]
]
```

Java's own XSLT processor can run it. It just needs to be told how to read the files:

```java
Source stylesheet = new SAXSource(new XonReader(), new InputSource("short.xsl.xon"));
Source list = new SAXSource(new XonReader(), new InputSource("list.xon"));

TransformerFactory.newInstance()
    .newTransformer(stylesheet)
    .transform(list, new StreamResult(System.out));
```

The result is:

```xml
<ul><li>Solaris</li></ul>
```

There is no XML file going in, and the processor was never written with XON in mind. It was written for the
information.

## The syntax can move

Keeping the two apart also makes it easy to experiment. XON has changed its syntax several times already. An early
version wrote that note with curly braces:

```
{ note "Read the " { em "appendices" } " too." }
```

Now it has square brackets, and only around the children:

```
note [ "Read the " em [ "appendices" ] " too." ]
```

It is the same information in both, so the XML on the other side didn't change at all.

We did go past the information set in one place. It says that attributes have no order, but XON keeps the order they
were written in. Losing that always kills line based diff tools.

## It is an experiment

XON is at version 0.5, and the format can still change. I am not suggesting that anyone go convert their files. The
interesting part, to me, is that XML the syntax and XML the information are two different things, and the standard
APIs already let you swap one without touching the other. That is how writing XML can feel so different and still come
with the tools that were built for it.

If you want to see some of your own XML written this way, there is a converter on [the XON
site](https://xiantrimble.com/xon/). The code is on [GitHub](https://github.com/ctrimble/xon).
