const shops=[
[
'我把无花果蜡烛点燃前后的状态放在不同位置。首页用烛光传达氛围，详情页用实物切面、香调和选项帮助顾客判断哪一款适合自己。|I showed the fig candle both lit and unlit. The homepage sets the mood with candlelight. On the product page, close-ups, scent notes and variants help shoppers choose.',
'品牌首页 · 从烛光到制作故事|Homepage · From candlelight to craft',
'品牌视觉|Visual identity','首屏用暖金色烛火照亮无花果的切面，左侧留给产品名和选购按钮。酒红色贯穿页面分区，米白色留给标题和说明，让叙事与商品信息交替出现。|Golden light reveals the cut fig on the right, leaving room for the name and action on the left. Burgundy panels alternate with ivory headings to separate story and product information.',
'三个卖点，三种画面|Three benefits in pictures','在主视觉下方，用三个圆形细节图分别说明天然材质、手工制作和放松氛围。先展示看得见的材料与工艺，再引向点燃后的使用感受。|Three circular details introduce natural materials, handcraft and a calming ambience. Tangible features come before the more subjective experience of lighting the candle.',
'内容顺序|Story sequence','系列场景之后放单品卡，再用手持蜡烛、制作过程和床边阅读的画面延续故事。访客可以直接挑选产品，也可以继续了解品牌，最后从页尾订阅。|Collection scenes lead to a product card, followed by hand-held details, making-of imagery and a bedside reading scene. Shoppers can choose an item early or continue to the newsletter.',
'商品长页 · 从香型到购买|Product page · From scent to checkout',
'首屏选择|Choosing a variant','左边用主图和缩略图展示产品外观，右边集中放名称、价格、三款香型与购买按钮。切换香型时，顾客能同时看到商品外观和价格。|A large image and thumbnails sit beside the name, price, three scent options and purchase controls. The choice stays close to both the product image and price.',
'把气味讲具体|Describing scent','向下先看点燃效果，再读香调和材质说明。制作细节与生活场景交替出现，分别回答“它闻起来像什么”和“什么时候适合点它”。|A lit close-up leads into notes and ingredients. Craft details alternate with lifestyle scenes to answer two questions — what does it smell like, and when would I light it?',
'长页中的购买入口|Keeping purchase controls accessible','页面底部的固定加购栏保留已选商品和操作入口，顾客读完评论与 FAQ 后无需重新寻找首屏按钮。截图中的评价与数字未经核验。|A sticky cart bar keeps the selection and action visible through reviews and FAQs. Review claims and figures in the screenshots are unverified.',
'比较首屏与固定栏的加购点击，按阅读深度拆分，判断长页后半段是否仍有购买需求。|Compare clicks on the initial and sticky cart controls by scroll depth to see where shoppers are ready to act.'],
[
'首页给出两种找货方式。知道要买什么的顾客可以按品类进入，准备参加派对的顾客则可以先看完整造型，再挑衣服与配饰。|The homepage offers two starting points. Shoppers with a specific item in mind can choose a category. Party shoppers can start with a complete look and pick out individual pieces.',
'节日首页 · 从赠礼到选款|Holiday homepage · From offer to outfit',
'营销入口|Campaign entry','把 Free Gift 赠礼横幅放在首屏，紧接着排列上装、下装、外套等品类入口。读完活动信息后，访客可以直接选择下一步想看的商品。|A Free Gift banner leads into shortcuts for tops, bottoms and outerwear. Shoppers can move straight from the offer to a category.',
'商品发现|Product discovery','Holiday Party 用红色礼服与聚会场景交代穿搭场合。下方用多组服装造型和配饰特写延续搭配思路，系列页再用统一网格展示不同款式和价格。|Holiday Party introduces the occasion with red dresses. Styled looks and accessory close-ups carry the idea into a collection grid where shoppers compare cuts and prices.',
'信任与留存|Trust and retention','在品牌造型之后展示用户穿搭，让顾客看到不同的人如何搭配同类商品。页面末尾集中呈现服务信息和邮件订阅，方便查询购物保障或接收后续活动。|Customer looks follow campaign imagery to show other ways to wear similar pieces. Service information and newsletter signup close the page.',
'商品详情 · 衣服看合身，配饰看比例|Product pages · Fit and scale',
'信息层级|Information hierarchy','主图旁集中展示商品名、价格、规格和购买按钮。服饰页保留完整造型图，配饰页将手腕佩戴照放大，先让顾客看清商品与身体的比例。|Name, price, options and purchase controls sit beside the main image. Full looks show apparel fit, while a wrist close-up establishes the scale of a cuff.',
'两类商品的决策依据|Different questions by category','服装需要判断长度和版型，因此补充尺码、模特资料和护理说明。手镯则通过佩戴角度展示宽度与轮廓，帮助顾客判断是否适合日常搭配。|Sizing, model references and care notes help assess a dress. A worn view of the cuff reveals its width and silhouette for everyday styling.',
'关联推荐|Related items','在 You may also like 中并列配饰与服装，让看完手镯的顾客继续浏览同类款式，或回到服装搭配。|You may also like pairs accessories with apparel, offering shoppers a choice between similar cuffs and complementary clothing.',
'分别记录品类入口和节日造型入口带来的商品页访问，再比较两组访客的加购率。|Compare product visits and subsequent add-to-cart rates for category shortcuts versus holiday looks.'],
[
'我把首页当作一段从餐桌到卧室的逛店路线。先让顾客看见商品放进家里的样子，再把对应单品放在场景附近，方便逐件比较。|I arranged the homepage as a walk from the dining table to the bedroom. Each scene leads directly to nearby products so shoppers can compare the pieces they just saw.',
'首页结构 · 用场景组织品类|Homepage · Organizing by scene',
'统一视觉语言|A shared palette','首屏用自然光、木质器皿和浅色陶瓷建立暖棕基调，低饱和绿用于导航和订阅区域。家居品类变化时，背景和材质仍然连贯。|Natural light, wood and pale ceramics establish warm browns. Muted green anchors navigation and signup so the palette stays consistent across categories.',
'从餐桌进入餐具系列|From table to tableware','餐桌主图先呈现杯、盘和碗组合使用时的比例，紧接着是 Dining 商品行。顾客可以从整体搭配中找到感兴趣的单品，再看单独的形状和价格。|The hero shows cups, plates and bowls in proportion. A Dining row immediately below isolates each shape and price for comparison.',
'用灯光切换场景|A change of light','用点亮的床头灯和暖色文案区分隔餐具与灯具。与白天的餐桌相比，夜间场景突出的是亮灯后的氛围，也提示访客进入了下一个品类。|A glowing bedside lamp and warm copy panel separate tableware from lighting. The shift from daylight to evening introduces the next category through the effect of the light.',
'商品陈列 · 从浏览到加购|Merchandising · From browsing to cart',
'重复使用商品卡片结构|Consistent product cards','餐具、灯具和家纺都按四列展示。每张卡片把商品图、名称、价格和加购入口按相同顺序排列，跨品类浏览时不必重新寻找按钮。|Dining, lighting and textiles use four-column rows. Each card keeps image, name, price and cart action in the same order.',
'兼顾灵感与明确需求|Two ways to browse','场景横幅展示如何使用商品，灯具和家纺的单品图则便于比较形状、纹理和配色。访客可以沿着场景继续看，也可以在商品行里直接加购。|Banners show a product in use. Lighting and textile cards isolate shape, texture and color so visitors can keep exploring or add an item directly.',
'给暂时不购买的人留入口|An invitation to return','家纺陈列后用绿色 Get first access 订阅区收尾，再进入页脚。把订阅放在完整浏览之后，让访客看过品类与风格再决定是否接收新品信息。|A green Get first access signup follows the textiles row just before the footer. Visitors see the assortment and visual style before deciding whether to subscribe.',
'按品类比较场景横幅点击、商品卡加购和页尾订阅，区分顾客对场景的兴趣与选购意愿。|Compare banner clicks and card additions by category, then review footer signups separately to distinguish browsing interest from shopping intent.']]
const brands=[
['Maileg','@mailegworld','34.1 万粉丝 · 关注 67|341K followers · 67 following',
'简介把 Stories、Play 和 Interiors 放在一起。精选动态用 Soft Friends、Interior、Rabbits 和 LouiMax 区分主题与角色。低饱和布景和微缩家具可能吸引家庭与重视生活美学的收藏者。|The bio combines Stories, Play and Interiors. Highlights include Soft Friends, Interior, Rabbits and LouiMax. Muted miniature interiors may appeal to families and design-conscious collectors.',
'派对、故事封面与家居照片沿用相近的色调和道具。家具与布艺交代角色在做什么，LouiMax 的故事还延伸到官网同名主题书籍。|Party scenes, book covers and interiors share a palette. Furniture and fabrics tell part of the story. LouiMax also appears in a related book on the brand site.',
'固定场景能否让人愿意再看一次？用同一套布景拍 Lina 的三幕日常，与单品展示对照，比较收藏率和观看时长。|Will viewers return to a familiar set? Film three scenes from Lina’s day and compare saves and watch time against product-only posts.'],
['Jellycat','@jellycat','356.7 万粉丝 · 关注 1,675|3.567M followers · 1,675 following',
'简介用 #Sharingjoy 强调快乐与分享，精选动态围绕 Brunch、Diner、Pâtisserie 和 Jellyfest 等体验展开。高饱和背景和拟人化动作可能吸引送礼人群与年轻成年收藏者。|#Sharingjoy frames the account around shared joy. Highlights group Brunch, Diner, Pâtisserie and Jellyfest experiences. Vivid sets and expressive characters may attract gift buyers and young adult collectors.',
'三张 Reels 封面分别用纯色背景、动作预告和生日场景突出单一主角。玩偶有了表演动作，开箱或庆生也给观众一个转发给朋友的理由。|Three Reels covers use bold backgrounds, an anticipated action and a birthday setting. A single character anchors each frame, while a celebration gives viewers a reason to share.',
'在时长相同的 Reels 中对比普通展示与开箱、换装、礼赠情境，跟踪观看表现、分享率和主页访问。|Compare equal-length Reels featuring a simple display versus an unboxing, outfit change or gift ritual. Track viewing, share rate and profile visits.'],
['Sylvanian Families','@sylvanianfamilies_uk','21.4 万粉丝 · 关注 4,689|214K followers · 4,689 following',
'简介以 Sylvanian Village、家庭、自然和爱邀请用户进入角色世界。精选动态收录 Comic Con、Miniso、电影及节庆活动，微缩家庭生活可能同时吸引家庭用户和成年收藏者。|The bio introduces Sylvanian Village through family, nature and love. Highlights cover Comic Con, Miniso, films and holidays. Miniature family life may reach families and adult collectors alike.',
'圣诞布景、12 月角色生日表与家庭日常把日历事件变成固定栏目。官方 40 周年摄影比赛还通过主题和专属标签邀请用户上传照片与视频。|Christmas scenes, December birthdays and family life turn calendar events into recurring posts. The 40th anniversary photo contest invited tagged photo and video entries.',
'为 Lina 设计月度主题征集，获得授权后转发。记录有效投稿、互动账户及评论中的需求，观察降低参与门槛能否增加投稿。|Invite monthly contributions and repost with permission. Track valid entries, engaged accounts and requests in comments to test whether a simpler brief increases submissions.']]
const plans=[
['Monchhichi','Lina’s Outfit Diary','Reels / 轮播 · 日常穿搭塑造角色性格|Reels / Carousel · Everyday looks build character','分享率、收藏率|Share and save rates'],
['Maileg','A Day with Lina','Feed / Reels · 统一场景中的连续生活故事|Feed / Reels · Episodic stories in a recurring set','收藏率、观看时长|Save rate and watch time'],
['Jellycat','Meet Your Lina','Reels · 实拍开箱、细节和送礼仪式|Reels · Real unboxing, details and gifting','分享率、主页访问|Share rate and profile visits'],
['Sylvanian Families','#LinaLittleMoments','Stories / Feed · 主题征集，授权后转发|Stories / Feed · Themed submissions reposted with permission','有效投稿、互动账户|Valid entries and engaged accounts']]
const briefs=[
'圣诞树下许愿。暖光和礼物烘托陪伴感，让 Lina 用第一人称问读者的愿望。|A wish under the tree. Warm light and presents frame Lina’s first-person question about the reader’s own wish.',
'圣诞烘焙日常。两只小熊协作做饼干，借角色关系邀请读者分享自己的节日习惯。|Two bears bake together. Their friendship opens a conversation about readers’ holiday traditions.',
'圣诞穿搭指南。用拼贴拆解衣服和配饰，可与许愿图组成轮播，让收藏者从完整造型看到搭配细节。|An outfit collage breaks down clothing and accessories. Pair it with the wish image in a carousel for collectors.',
'小熊圣诞树。用多个角色堆出圣诞树轮廓，把节日祝福变成一张容易记住和转发的合照。|The bears form a Christmas tree silhouette, turning a holiday greeting into a memorable group photo.']
let chosen=0
function audit(n){
 chosen=n
 const [name,handle,stats,...notes]=brands[n]
 document.querySelectorAll('.brands button').forEach((btn,j)=>btn.setAttribute('aria-pressed',j===n))
 $('#audit').innerHTML='<div><small>'+handle+' · '+t(stats)+'</small>'+shot(10+n*2)+'</div><div>'+notes.map((p,j)=>'<h4>'+t(['账号定位与受众假设|Positioning and potential audience','内容样本与叙事方式|How the posts tell a story','我的判断与验证方法|What I would test'][j])+'</h4><p>'+t(p)+'</p>').join('')+'</div>'
 $('#feed').innerHTML=shot(11+n*2)+'<div><small>TEDDYTALES　 /　0'+(n+2)+'</small><h3>'+plans[n+1][1]+'</h3><p>'+t(plans[n+1][2])+'</p></div>'
}
function chapters(){
 $('#matrix').innerHTML='<div class="labels">'+['品牌参照|Reference','内容栏目|Series','形式与目的|Format & purpose','验证指标|Metrics'].map(x=>'<span>'+t(x)+'</span>').join('')+'</div>'+plans.map(([name,series,format,kpi])=>'<div><small>'+name+'</small><b>'+series+'</b><span>'+t(format)+'</span><span>'+t(kpi)+'</span></div>').join('')
 $('#samples').innerHTML=posts.map(([name,copy,kpi],i)=>'<article>'+shot(stories[3][2][i])+'<h3>'+name+'</h3><blockquote>“'+copy+'”</blockquote><p>'+t(briefs[i])+'</p><small>'+t(kpi)+'</small></article>').join('')
 audit(chosen)
}
const exhibits=[
[[[1005,'首屏与卖点|Hero & benefits'],[1000,'完整首页|Full homepage']],[[1084,'香型选择|Variants'],[1089,'香调与工艺|Notes & craft'],[1079,'完整详情页|Full page']]],
[[[751,'节日首屏|Campaign'],[756,'系列页|Collection'],[746,'完整首页|Full homepage']],[[846,'配饰详情|Accessories'],[841,'服装详情|Apparel']]],
[[[924,'餐桌与灯光|Scenes'],[919,'完整首页|Full homepage']],[[919,'商品与订阅|Cards & signup'],[924,'商品卡细节|Card details']]]]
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
 const data=shops[i]
 return '<p class="lead">'+t(data[0])+'</p><div class="role">'+t('独立完成　/　页面规划、图文设计、AI 生图与 Photoshop 后期|My role　/　Page planning, layout, AI imagery and Photoshop editing')+'</div>'+
 [0,1].map(j=>{
 const n=1+7*j
 return '<div class="casepart"><h3><em>0'+(j+1)+'</em>'+t(data[n])+'</h3><div class="pair"><div id="ex'+j+'"><div class="choices">'+exhibits[i][j].map((v,k)=>'<button onclick="showExhibit('+[i,j,k].join(',')+')">'+t(v[1])+'</button>').join('')+'</div><div class="viewer" tabindex="0" role="region"></div><span class="scrolltip"></span><button class="enlarge">'+t('放大查看完整图片　↗|View full image　↗')+'</button></div><div>'+[0,1,2].map(m=>'<h4>'+t(data[n+1+2*m])+'</h4><p>'+t(data[n+2+2*m])+'</p>').join('')+'</div></div></div>'
 }).join('')+'<aside><small>'+t('后续如何验证 · 复盘计划|WHAT I WOULD TEST')+'</small><p>'+t(data[15])+'</p></aside>'
}
