from PIL import Image, ImageEnhance, ImageOps
import sys

before_src = 'c:/User Victoria/drsusanassarian/assets/teeth_before.png'
after_src = 'c:/User Victoria/drsusanassarian/assets/teeth_after.png'

try:
    img_b = Image.open(before_src)
    img_a = Image.open(after_src)
    
    # Variation 2: Flipped, warmer
    b2 = ImageOps.mirror(img_b)
    a2 = ImageOps.mirror(img_a)
    b2 = ImageEnhance.Color(b2).enhance(1.2)
    a2 = ImageEnhance.Color(a2).enhance(1.2)
    b2.save('c:/User Victoria/drsusanassarian/assets/teeth_before_2.png')
    a2.save('c:/User Victoria/drsusanassarian/assets/teeth_after_2.png')

    # Variation 3: Cropped and scaled
    w, h = img_b.size
    box = (int(w*0.05), int(h*0.05), int(w*0.95), int(h*0.95))
    b3 = img_b.crop(box).resize((w, h), Image.LANCZOS)
    a3 = img_a.crop(box).resize((w, h), Image.LANCZOS)
    b3 = ImageEnhance.Brightness(b3).enhance(0.9)
    a3 = ImageEnhance.Brightness(a3).enhance(0.9)
    b3.save('c:/User Victoria/drsusanassarian/assets/teeth_before_3.png')
    a3.save('c:/User Victoria/drsusanassarian/assets/teeth_after_3.png')

    # Variation 4: Flipped, cropped, high contrast
    b4 = ImageOps.mirror(b3)
    a4 = ImageOps.mirror(a3)
    b4 = ImageEnhance.Contrast(b4).enhance(1.2)
    a4 = ImageEnhance.Contrast(a4).enhance(1.2)
    b4.save('c:/User Victoria/drsusanassarian/assets/teeth_before_4.png')
    a4.save('c:/User Victoria/drsusanassarian/assets/teeth_after_4.png')

    # Variation 5: Shifted crop
    box5 = (0, int(h*0.1), w, h)
    b5 = img_b.crop(box5).resize((w, h), Image.LANCZOS)
    a5 = img_a.crop(box5).resize((w, h), Image.LANCZOS)
    b5.save('c:/User Victoria/drsusanassarian/assets/teeth_before_5.png')
    a5.save('c:/User Victoria/drsusanassarian/assets/teeth_after_5.png')

    # Variation 6: Flipped shifted crop
    b6 = ImageOps.mirror(b5)
    a6 = ImageOps.mirror(a5)
    b6 = ImageEnhance.Color(b6).enhance(0.8)
    a6 = ImageEnhance.Color(a6).enhance(0.8)
    b6.save('c:/User Victoria/drsusanassarian/assets/teeth_before_6.png')
    a6.save('c:/User Victoria/drsusanassarian/assets/teeth_after_6.png')
    print('Variations created successfully.')
except Exception as e:
    print('Error:', e)
