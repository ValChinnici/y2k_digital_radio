import struct,zipfile,random
def bmp(w,h,f):
    row=(w*3+3)//4*4;px=bytearray()
    for y in range(h-1,-1,-1):
        r=bytearray()
        for x in range(w):
            c=f(x,y);r+=bytes((c[2],c[1],c[0]))
        px+=r+b'\0'*(row-w*3)
    return struct.pack('<2sIHHI',b'BM',54+len(px),0,0,54)+struct.pack('<IiiHHIIiiII',40,w,h,1,24,0,len(px),0,0,0,0)+px
def cells(ws,hs,base):
    def f(x,y):
        cx=x//ws;cy=y//hs;e=x%ws in(0,ws-1) or y%hs in(0,hs-1)
        return (20,20,20) if e else tuple((b+cx*37+cy*61)%200+40 for b in base)
    return f
z=zipfile.ZipFile('test.wsz','w',zipfile.ZIP_DEFLATED)
S={'MAIN':(275,116,lambda x,y:(90,60,120) if (x//5+y//5)%2 else (80,55,110)),'TITLEBAR':(344,87,cells(9,9,(200,40,40))),'CBUTTONS':(136,36,cells(23,18,(40,90,200))),'numbers':(99,13,cells(9,13,(0,120,60))),'PLAYPAUS':(42,9,cells(9,9,(200,200,0))),'MONOSTER':(56,24,cells(29,12,(10,150,150))),'VOLUME':(68,433,cells(68,15,(120,30,60))),'SHUFREP':(92,85,cells(23,15,(60,60,60))),'POSBAR':(307,10,cells(248,10,(100,100,0))),'TEXT':(155,18,cells(5,6,(200,200,200))),'EQMAIN':(275,315,lambda x,y:(50,90,60) if y<116 else cells(15,65,(180,60,20))(x-13,y-164)),'PLEDIT':(280,186,cells(25,20,(90,20,140)))}
for k,(w,h,f) in S.items(): z.writestr('Skin Folder/'+k+'.BMP',bmp(w,h,f))
z.writestr('pledit.txt','[Text]\r\nNormal=#F0E060\r\nCurrent=#FFFFFF\r\nNormalBG=#201030\r\nSelectedBG=#603080\r\nFont=Arial\r\n')
z.writestr('viscolor.txt','\r\n'.join(f'{i*10},{255-i*10},80, // c' for i in range(24)))
z.close()
open('bad.wsz','wb').write(b'not a zip at all, sorry....................')
