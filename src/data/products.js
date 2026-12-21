// Free stock photos from pexels.com. Change an ID to swap a photo.
export const px = (id, w = 800) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`

const p = (id, name, price, category, image, left) => ({ id, name, price, category, image: px(image), left })
export const products = [
  p(1,'Antique 22K Gold Bangles (Pair)',185000,'Wedding',37485309,3),
  p(2,'Traditional Gold Cocktail Ring',62000,'Gold Jewellery',34479812,5),
  p(3,'Classic Gold Jhumka Earrings',96500,'Earrings',18016512,2),
  p(4,'Bridal Gold Choker Necklace',245000,'Wedding',6387626,1),
  p(5,'Floral Gold Ring for Women',48000,'Daily Wearables',34479805,4),
  p(6,'Temple Gold Haar Necklace',315000,'Wedding',37485315,2),
  p(7,'Sculpted 22K Gold Kada Bracelet',145000,'Gold Jewellery',37485307,3),
  p(8,'Signet Gold Statement Ring',54500,'Gold Jewellery',1670723,3),
  p(9,'Antique Gold Chandbali Earrings',112000,'Earrings',13595676,3),
  p(10,'Gold Rope Chain & Pendant',88000,'Daily Wearables',6387623,3),
  p(11,'Filigree Gold Bangle Set',125000,'Daily Wearables',20493839,3),
  p(12,'Gold Drop Ear Studs',42500,'Earrings',18016511,3),
]
export const rupees = (n) => '₹' + n.toLocaleString('en-IN')
