f=require('fs'),n=f.readdirSync('/input')[0];f.writeFileSync('/output/'+n.slice(0,-3)+'.out',f.readFileSync('/input/'+n,'utf8').replace(/[a-z]/gi,c=>c<'a'?c.toLowerCase():c.toUpperCase()))
