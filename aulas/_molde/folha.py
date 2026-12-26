import sys
from PIL import Image
d,a,b,o=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]
n=list(range(a,b+1));w,h=640,360;c=3
im=Image.new('RGB',(w*c,h*((len(n)+c-1)//c)),'white')
for i,k in enumerate(n): im.paste(Image.open(f'{d}/{k:02d}.png').convert('RGB').resize((w-4,h-4)),((i%c)*w,(i//c)*h))
im.save(o)
