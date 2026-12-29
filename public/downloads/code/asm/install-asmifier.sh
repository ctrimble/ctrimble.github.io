#!/usr/bin/bash

mkdir -p ~/bin ~/.asmifier
for jar in asm asm-util; do
  curl -fo ~/.asmifier/$jar.jar "https://repo1.maven.org/maven2/org/ow2/asm/$jar/9.11.1/$jar-9.11.1.jar"
done
printf '#!/bin/sh\nexec java -cp "$HOME/.asmifier/*" org.objectweb.asm.util.ASMifier "$@"\n' > ~/bin/asmifier
chmod +x ~/bin/asmifier
