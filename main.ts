import*as f from'fs'
let[n]=f.readdirSync('/input')
f.writeFileSync('/output/'+n.slice(0,-2)+'out',(f.readFileSync('/input/'+n)+'').trim().replace(/.*\n/,'').replace(/(.)\1*/g,(m,c)=>m.length+c))
