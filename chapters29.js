function audit(){
 $('#audit').innerHTML=brands29.map((b,i)=>{
 const [title,labels,intro,analysis]=english29[i]
 const section=(h,p)=>'<div><h4>'+h+'</h4><p>'+p+'</p></div>'
 const link=(path,label)=>'<a target="_blank" rel="noopener noreferrer" href="https://www.instagram.com/'+path+'/">'+label+' ↗</a>'
 return '<article class="review"><h4><small>0'+(i+1)+' / 03</small>'+b.name+'</h4><div class="grid"><div>'+link(b.handle,'@'+b.handle)+shot(10+2*i)+'</div><div>'+b.intro.map(([h,v],j)=>section(en?t(['品牌与账号定位|Brand and positioning','内容类型与主页精选|Content and Highlights','更新节奏|Publishing schedule'][j]):h,en?intro[j]:v)).join('')+'</div></div><h5>'+t('高互动帖子|Top posts')+'</h5><p class="criteria">'+t('每个账号取 6 篇非置顶帖，按点赞与评论总数选出前三篇。|Top three of six unpinned posts by combined likes and comments.')+(i===1?t(' 两篇新品帖节选首句。| Launch captions are excerpted.'):'')+'</p><div class="igposts">'+b.posts.map(([id,label,code,likes,comments,caption],k)=>'<div>'+shot(26000+id)+link('p/'+code,en?labels[k]:label)+'<small>'+likes.toLocaleString('en-US')+t(' 赞 · | likes · ')+comments+t(' 条评论| comments')+'</small><p lang="en">'+caption.replaceAll('&','&amp;').replaceAll('<','&lt;')+'</p></div>').join('')+'</div><h5>'+(en?title:b.headline)+'</h5><div class="igcopy">'+b.rows.map(([h,p],j)=>section(en?analysis[j][0]:h,en?analysis[j][1]:p)).join('')+'</div></article>'
 }).join('')
}
const exhibits=[
[[[1005,'首屏与卖点|Hero & benefits'],[1000,'完整首页|Full homepage']],[[1084,'香型选择|Variants'],[1089,'香调与工艺|Notes & craft'],[1079,'完整详情页|Full page']]],
[[[751,'节日首屏|Campaign'],[756,'系列页|Collection'],[746,'完整首页|Full homepage']],[[846,'配饰详情|Accessories'],[841,'服装详情|Apparel']]],
[[[924,'餐桌与灯光|Scenes'],[919,'完整首页|Full homepage']],[[919,'商品与订阅|Cards & signup'],[924,'商品卡细节|Card details']]]]
exhibits.push(exhibits.shift())
exhibits[1]=[[exhibits[1][0][0],exhibits[1][1][1],exhibits[1][0][1]]]
function showExhibit(i,j,k){
 const area=document.getElementById('ex'+j)
 const [id,label]=exhibits[i][j][k]
 area.querySelectorAll('.choices button').forEach((b,n)=>b.setAttribute('aria-pressed',k===n))
 const viewer=area.querySelector('.viewer')
 viewer.setAttribute('aria-label',t(label))
 viewer.innerHTML='<button class="picture"><img alt="'+t(label)+'" src="'+id+'.webp"></button>'
 const pic=viewer.querySelector('img')
 const hint=area.querySelector('.scrolltip')
 hint.textContent=''
 viewer.scrollTop=0
 function ready(){
  if(!pic.isConnected)return
  const overflow=viewer.scrollHeight-viewer.clientHeight
  if(overflow>1)hint.textContent=t('↕ 框内滚动浏览|↕ Scroll inside')
  if(i===2&&j===1&&k===0)viewer.scrollTop=overflow*.78
 }
 pic.onload=()=>requestAnimationFrame(ready)
 if(pic.complete)requestAnimationFrame(ready)
 viewer.querySelector('button').onclick=()=>zoom(id)
 area.querySelector('.enlarge').onclick=()=>zoom(id)
}
function storeNotes(i){
 const data=(en?shopEN:shops29).slice([0,2,3][i]).flat()
 return '<div class="role">'+t('独立完成　/　网站搭建、页面排版及图文设计|My role　/　Store setup, layout, graphics and copy')+'</div>'+
 exhibits[i].map((_,j)=>{
 const n=7*j
 return '<div class="casepart"><h3><em>0'+(j+1)+'</em>'+t(data[n])+'</h3><div class="pair"><div id="ex'+j+'"><div class="choices">'+exhibits[i][j].map((v,k)=>'<button onclick="showExhibit('+[i,j,k].join(',')+')">'+t(v[1])+'</button>').join('')+'</div><div class="viewer" tabindex="0" role="region"></div><span class="scrolltip"></span><button class="enlarge">'+t('放大查看完整图片　↗|View full image　↗')+'</button></div><div>'+[0,1,2].map(m=>'<h4>'+t(data[n+1+2*m])+'</h4><p>'+t(data[n+2+2*m])+'</p>').join('')+'</div></div></div>'
 }).join('')
}

const shopEN=[
['Fashion and accessories','Holiday campaign','Party looks and a gift offer introduce the promotion in a seasonal setting.','Categories and styling','Collection links help shoppers find items. Styled looks pair outfits with accessories for cross-selling.','Trust and retention','Customer outfits and service details support purchase decisions. Email signup keeps shoppers informed of launches and offers.'],
['Product details and checkout','Information hierarchy','The main image, price, options and purchase controls sit together.','Decision support','Clothing pages show sizing, model details and care. Accessories are shown worn.','Recommendations','You may also like suggests complementary pieces.'],
['Homeware','Visual direction','Natural materials, warm browns and muted greens tie the collections together.','Categories','Tableware, lighting and textiles are grouped by setting. Each card includes a name, price and add-to-cart option.','Customer retention','Lifestyle banners introduce products and an email signup gives visitors a reason to return.'],
['Candle storefront','Visual identity','Burgundy, warm gold and ivory evoke the warmth of candlelight.','Benefits','Images and text highlight natural materials, handcraft and atmosphere.','Brand story','The hero leads into craftsmanship, home settings and email signup.'],
['Long-form product page','Purchase controls','Images, fragrance options, price and payment appear together. A sticky cart remains accessible while reading.','Sensory storytelling','Notes, materials, production and home settings describe the scent and experience.','Buyer questions','Reviews and FAQs address concerns. Ratings and figures in the screenshots are unverified.']]
const english29=[
['Christmas styling and seasonal marketing',['Decorating the truck','Choosing ornaments','Wrapping gifts'],['Maileg combines Nordic design, miniature settings and fairy tales for collectors, families and home décor enthusiasts.','Product scenes and Highlights grouped by character and theme offer styling ideas and show pieces from different collections together.','Six image posts appeared December 10–21 at intervals of one to three days, mainly in the Danish morning through noon. The focus was on holiday settings and a consistent identity.'],[['Audience','Collectors can find accessories and decorating ideas, while gift shoppers can compare festive options.'],['Holiday marketing','Christmas scenes combine several items so shoppers can picture different uses.'],['Creative approach','Warm vintage imagery and brief stories keep promotion subtle and give viewers material to save and share.'],['Potential value','Clear combinations may encourage repeat purchases and introduce new shoppers to the brand through gifting.']]],
['Seasonal editions and launches',['Valentine’s collection','Year of the Goat','Penguin reveal'],['Playful characters and expressive designs appeal to young women, plush collectors and gift buyers looking for companionship, social connection and collectables.','Character stories, launches and short videos complement Highlights about themed experiences in person.','From December 11 to 21 the six posts split evenly between videos and image posts. Releases were grouped to concentrate attention on new designs.'],[['Audience','Seasonal variations give fans something new to collect. Playful character content can attract newcomers.'],['Product launches','Valentine’s Day and the lunar zodiac link familiar characters to seasonal demand.'],['Participation','Consistent launch imagery builds recognition. Short videos and guessing games invite casual participation.'],['Shopping journey','Channel-specific release dates, early access and regional availability help customers choose when and where to buy.']]],
['Character stories and emotional appeal',['Window shopping','Walking home','Waking up'],['Animal families and miniature homes appeal to parents, children, adult collectors and viewers who enjoy comforting stories.','Recurring characters build familiarity. Highlights extend their world through collaborations, events and film.','December 17–22 brought five photos and one video, one post each morning around 9 am UK time. A regular rhythm supports the continuing stories.'],[['Audience','Children can role-play with the characters while adult collectors can build miniature scenes.'],['Storytelling','Everyday stories show houses, furniture and accessories in use and introduce the world of the characters.'],['Participation','Dialogue, questions and open endings invite readers to imagine what happens next.'],['Potential value','Continuing stories may encourage loyalty, fan creations and collecting across connected sets.']]]]
const compareEN=[['Maileg','Styled scenes show how products work together.','Show Lina in everyday outfits and settings to encourage repeat purchases of accessories.'],['Jellycat','Seasonal releases and playful interactions combine awareness with sales.','Use a seasonal calendar to coordinate teasers, launches and shopping information.'],['Sylvanian Families UK','Ongoing stories keep people attached to familiar characters.','Develop Lina’s personality through stories, audience participation and fan contributions.']]
const themesEN=[['New releases','Familiar characters give collectors a reason to return','Seasonal editions, different looks and limited releases can turn affection for a character into interest in a new version.'],['Styling','Scenes show how individual pieces work together','Everyday settings help viewers imagine owning a toy and pairing it with clothes, accessories and related products.'],['Character stories','Personality sustains an emotional connection','Recurring characters and connected stories give people a reason to follow even between purchases.'],['Community','Simple ways to take part help people feel included','Polls, character quizzes and joint storytelling give newcomers and fans different ways to contribute feedback on products and content.']]
const conceptsEN=[['Christmas Wish','A stop-motion Reel follows Lina wrapping gifts, writing a wish and making it under the tree. Reveal the wish at the end and invite viewers to share theirs.','Reels · 15–20s | Completion, comment and share rates'],['Christmas Baking','Two bears bake Christmas cookies together. A Stories poll invites families to share holiday photos with Lina.','Reels + Stories | Completion, engagement and submissions'],['Christmas Outfit Guide','A carousel and a filmed outfit change show combinations of clothes and accessories. Product tags and a Stories vote let viewers pick their favourites.','Reels + Carousel | Saves, product clicks and website traffic'],['A Bear-y Christmas','Add one bear with each swipe until the Christmas tree is complete. Invite viewers to recreate the arrangement and share their photos.','Reels + Stories | Completion, shares and submissions']]
function chapters(){
 audit()
 const line=([a,b,c])=>'<div class="row29"><strong>'+a+'</strong><div>'+b+'</div><div>'+c+'</div></div>'
 $('#insights29').innerHTML='<div class="head29">'+line(en?['Brand','Core approach','Ideas for TeddyTales']:['竞品品牌','核心运营策略','TeddyTales 可借鉴方向'])+'</div>'+(en?compareEN:comparison29).map(line).join('')+'<p class="end29">'+(en?'TeddyTales can connect craftsmanship and personalisation with stories about companionship, scenes that inspire purchases and community participation.':conclusion29)+'</p><h4>'+t('玩偶品牌的 Instagram 内容营销逻辑|Instagram marketing for toy brands')+'</h4><p>'+t('基于三个竞品的 18 篇节日主题帖文，从用户消费动机、内容价值及商业转化三个维度，归纳玩偶品牌的核心运营策略。|A review of 18 seasonal posts across three brands, considering buyer motivations, content value and sales.')+'</p>'+(en?themesEN:logic29).map(([a,b,c],i)=>'<div class="theme29"><strong>0'+(i+1)+'　'+a+'</strong><div><b>'+b+'</b><p>'+c+'</p></div></div>').join('')
 $('#samples').innerHTML=[0,1].map(i=>'<div class="topic29"><h4>'+t(['Instagram 节日内容策划|Instagram holiday storytelling','产品种草与节日互动|Product discovery and participation'][i])+'</h4><p>'+t(['Christmas Moments / 围绕莉娜熊的陪伴属性与家庭消费场景，策划圣诞主题短视频内容。|Christmas Moments / Short videos about Lina and family traditions.','Christmas Style / 结合莉娜熊的换装属性与节日消费场景，策划产品推广及用户互动内容。|Christmas Style / Seasonal styling and interactive posts featuring Lina.'][i])+'</p></div>'+[2*i,2*i+1].map(j=>{
 const [name,quote,body,kpi]=samples29[j],e=conceptsEN[j]
 return '<article>'+shot([1932,1935,2025,2028][j])+'<div><small>'+t('创意示意图|Concept image')+'</small><h3>'+(en?e[0]:name)+'</h3><blockquote lang="en">'+quote+'</blockquote><p>'+(en?e[1]:body)+'</p><small>'+(en?e[2]:kpi)+'</small></div></article>'
 }).join('')).join('')
}
