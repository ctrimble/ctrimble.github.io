// The themes on the home page and the lists on the long tail page. The featured projects are in src/pages/index.astro.
export interface Project {
  name: string;
  /** The repository's name, or `featured` for the part of the home page that shows the project. */
  repo?: string;
  featured?: string;
  years: string;
  uses: string;
  about: string;
  /** What it works with, as small labels. Only where it helps to tell projects apart. */
  topics?: string[];
}
export interface Part { name?: string; projects: Project[] }
export interface Group { name: string; parts: Part[] }

export const themes: Group[] = [
  {
    name: 'XML',
    parts: [{ projects: [
      { name: 'XON', featured: 'xon', years: '2026', uses: 'Java, JavaScript', about: 'The same information as XML, written more like JSON.' },
    ] }],
  },
  {
    name: 'Media',
    parts: [
      { name: 'Creating', projects: [
        { name: 'Portrait Mode', repo: 'portrait-mode', topics: ['Looking Glass'], years: '2022', uses: 'Shell', about: 'Scripts that get iPhone Portrait mode photos ready for the Portrait, a holographic display.' },
      ] },
      { name: 'Managing and playing', projects: [
        { name: 'discfs', featured: 'discfs', topics: ['Plex', 'Jellyfin'], years: '2026', uses: 'Python, Docker', about: 'Shows a CD that was ripped to one FLAC file as a folder of songs.' },
        { name: 'Media Sync', repo: 'media-sync', years: '2022', uses: 'Docker', about: 'Copies media files from one folder to another, and moves renamed files instead of copying them again.' },
      ] },
    ],
  },
  {
    name: 'Dropwizard',
    parts: [{ projects: [
      { name: 'Dropwizard Copycat', repo: 'dropwizard-copycat', years: '2015 to 2017', uses: 'Java', about: 'Adds Copycat to a Dropwizard application, with an example.' },
      { name: 'Dropwizard JGroups', repo: 'dropwizard-jgroups', years: '2014', uses: 'Java', about: 'Puts JGroups settings in Dropwizard’s own config file.' },
      { name: 'Maven Archetypes', repo: 'maven-archetypes', years: '2013 to 2015', uses: 'Maven', about: 'Starts a new Dropwizard application with Guice, or a project with several modules.' },
    ] }],
  },
  {
    name: 'AWS',
    parts: [{ projects: [
      { name: 'Serverless GraphQL Hello World', repo: 'serverless-graphql-hello-world', years: '2020', uses: 'TypeScript', about: 'GraphQL on AWS Lambda, set up with the CDK. It also runs on your own machine.' },
    ] }],
  },
];

export const longTail: Group[] = [
  {
    name: 'Java libraries',
    parts: [{ projects: [
      { name: 'JUnit Guice', repo: 'junit-guice', years: '2016', uses: 'Java', about: 'A JUnit 4 rule that injects a test’s fields with Guice.' },
      { name: 'Graphene', repo: 'graphene', years: '2014 to 2015', uses: 'Java, OpenCL', about: 'Large graph computations with OpenCL. This project is a toy. You have been warned.' },
      { name: 'Guice JSON Grapher', repo: 'guice-json-grapher', years: '2014', uses: 'Java', about: 'Writes the graph of a Guice application as JSON.' },
      { name: 'Neon', repo: 'neon', years: '2012', uses: 'Java', about: 'Lets each application in a JVM have URL protocols of its own. Not yet mature enough for use.' },
    ] }],
  },
  {
    name: 'Maven and builds',
    parts: [{ projects: [
      { name: 'Maven Format Lifecycle', repo: 'maven-format-lifecycle', years: '2014', uses: 'Maven', about: 'Adds a format command to Maven builds, for whichever formatters you bind to it.' },
      { name: 'Maven Imports', repo: 'maven-imports', years: '2014', uses: 'Maven', about: 'Brings JUnit, Hamcrest and Mockito into a build together.' },
      { name: 'Homebrew Tap', repo: 'homebrew-tap', years: '2013', uses: 'Ruby', about: 'A Homebrew formula for comb, the Java Combinatorics command.' },
      { name: 'Parent POM', repo: 'parent-pom', years: '2012 to 2015', uses: 'Maven', about: 'A basic parent POM for Maven projects.' },
    ] }],
  },
  {
    name: 'Examples',
    parts: [{ projects: [
      { name: 'BPMN Bootstrap', repo: 'bpmn-bootstrap', years: '2021', uses: 'Shell', about: 'A starting point for a project with BPMN diagrams.' },
      { name: 'Clojure Example', repo: 'clojure-example', years: '2013', uses: 'Clojure', about: 'A very basic REST service, made with Liberator.' },
      { name: 'Jersey Docker Example', repo: 'jersey-docker-example', years: '2013', uses: 'Java', about: 'A small Jersey service that was meant to go into Docker, and never got there.' },
    ] }],
  },
];
