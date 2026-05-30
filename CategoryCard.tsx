export const BLOGGER_XML_TEMPLATE = `<?xml version="1.0" encoding="UTF-8" ?>
<!DOCTYPE html>
<html b:css='false' b:defaultwidgetversion='2' b:layoutsversion='3' expr:dir='data:blog.languageDirection' xmlns='http://www.w3.org/1999/xhtml' xmlns:b='http://www.google.com/2005/gml/b' xmlns:data='http://www.google.com/2005/gml/data' xmlns:expr='http://www.google.com/2005/gml/expr'>
  <head>
    <meta content='width=device-width, initial-scale=1' name='viewport'/>
    <title><data:blog.pageName/> - <data:blog.title/></title>
    
    <b:skin><![CDATA[
      /* 
       * AI Community - Blogger Theme
       * Built for Arabic AI Tools Directory
       */
      :root {
        --primary: #2563EB;
        --secondary: #F8F4EE;
        --text: #222222;
        --bg: #FFFFFF;
      }
      
      * { box-sizing: border-box; }
      body {
        margin: 0;
        font-family: 'Inter', 'Noto Sans Arabic', sans-serif;
        background-color: var(--bg);
        color: var(--text);
        line-height: 1.6;
      }
      
      .container { max-width: 1200px; margin: 0 auto; padding: 0 20px; }
      
      /* Header */
      header { border-bottom: 1px solid #f1f1f1; padding: 20px 0; background: #fff; position: sticky; top: 0; z-index: 100; }
      .nav-flex { display: flex; justify-content: space-between; items-center; }
      .logo { display: flex; align-items: center; gap: 10px; font-weight: bold; font-size: 24px; text-decoration: none; color: #000; }
      .logo-box { background: var(--primary); color: #fff; padding: 5px 10px; border-radius: 8px; }
      
      /* Hero */
      .hero { padding: 80px 0; text-align: center; background: radial-gradient(circle at top right, #f0f7ff, transparent); }
      .hero h1 { font-size: 48px; margin-bottom: 20px; font-weight: 800; }
      .hero p { font-size: 20px; color: #666; max-width: 700px; margin: 0 auto 40px; }
      .search-box { max-width: 600px; margin: 0 auto; position: relative; }
      .search-box input { width: 100%; padding: 20px 30px; border-radius: 50px; border: 2px solid #eee; font-size: 18px; outline: none; transition: 0.3s; }
      .search-box input:focus { border-color: var(--primary); box-shadow: 0 0 0 5px rgba(37, 99, 235, 0.1); }
      
      /* Grid */
      .tool-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 30px; margin-top: 50px; }
      
      /* Tool Card */
      .tool-card { border: 1px solid #eee; border-radius: 20px; overflow: hidden; transition: 0.3s; height: 100%; display: flex; flex-direction: column; }
      .tool-card:hover { transform: translateY(-5px); box-shadow: 0 20px 40px rgba(0,0,0,0.05); }
      .tool-img { height: 200px; background: #f9f9f9; overflow: hidden; position: relative; }
      .tool-img img { width: 100%; height: 100%; object-fit: cover; }
      .tool-badge { position: absolute; top: 15px; right: 15px; background: #fff; padding: 5px 15px; border-radius: 50px; font-size: 12px; font-weight: bold; border: 1px solid #eee; }
      .tool-info { padding: 25px; flex: 1; display: flex; flex-direction: column; }
      .tool-header { display: flex; align-items: center; gap: 15px; margin-bottom: 15px; }
      .tool-logo { width: 45px; height: 45px; border-radius: 10px; background: #f0f0f0; padding: 5px; object-fit: contain; }
      .tool-title { font-weight: 800; font-size: 18px; margin: 0; }
      .tool-cat { background: #eff6ff; color: #2563eb; font-size: 11px; padding: 2px 8px; border-radius: 4px; font-weight: bold; }
      .tool-desc { font-size: 14px; color: #666; margin-bottom: 20px; line-height: 1.5; flex-grow: 1; }
      .tool-footer { border-top: 1px solid #f9f9f9; padding-top: 20px; display: flex; justify-content: space-between; align-items: center; }
      .tool-rating { display: flex; align-items: center; gap: 5px; font-size: 14px; font-weight: bold; }
      .btn-primary { background: #000; color: #fff; padding: 10px 20px; border-radius: 12px; text-decoration: none; font-size: 14px; font-weight: bold; transition: 0.3s; }
      .btn-primary:hover { background: var(--primary); }
      
      /* RTL overrides */
      [dir='rtl'] .hero { text-align: center; }
      [dir='rtl'] .tool-badge { right: auto; left: 15px; }
      
      @media (max-width: 768px) {
        .hero h1 { font-size: 32px; }
        .hero p { font-size: 16px; }
      }
    ]]></b:skin>
    
    <b:template-script>
      // SEO and Global Logic
    </b:template-script>
  </head>
  
  <body expr:class='data:blog.pageType'>
    <header>
      <div class='container'>
        <div class='nav-flex'>
          <a class='logo' href='/'>
            <div class='logo-box'>AI</div>
            AI Community
          </a>
          <nav>
            <!-- Add search or menu tags here -->
          </nav>
        </div>
      </div>
    </header>

    <b:if cond='data:blog.url == data:blog.homepageUrl'>
      <section class='hero'>
        <div class='container'>
          <div class='hero-tag'>مجمع العرب لأدوات الـ AI 🚀</div>
          <h1>كل أدوات الذكاء الاصطناعي <br/> في مكان واحد يا نجم!</h1>
          <p>بدل ما تتوه وتدور في 100 موقع، إحنا روقنا عليك وجمعنالك أحسن الأدوات اللي هتحتاجها.</p>
          <div class='search-box'>
            <form action='/search' method='get'>
              <input name='q' placeholder='عايز أداة تعملك إيه؟...' type='text'/>
            </form>
          </div>
        </div>
      </section>
    </b:if>

    <main class='container'>
      <div class='tool-grid'>
        <b:section id='main' showaddelement='yes'>
          <b:widget id='Blog1' locked='true' title='Blog Posts' type='Blog'>
            <b:includable id='main'>
              <b:loop values='data:posts' var='post'>
                <div class='tool-card'>
                  <div class='tool-img'>
                    <b:if cond='data:post.firstImageUrl'>
                      <img expr:src='data:post.firstImageUrl'/>
                    <b:else/>
                      <img src='https://placehold.co/600x400?text=AI+Tool'/>
                    </b:if>
                    <div class='tool-badge'>Freemium</div>
                  </div>
                  <div class='tool-info'>
                    <div class='tool-header'>
                      <img class='tool-logo' src='https://placehold.co/100x100?text=AI'/>
                      <div>
                        <h3 class='tool-title'><data:post.title/></h3>
                        <b:if cond='data:post.labels'>
                           <span class='tool-cat'><data:post.labels[0].name/></span>
                        </b:if>
                      </div>
                    </div>
                    <p class='tool-desc'><data:post.snippet/></p>
                    <div class='tool-footer'>
                      <div class='tool-rating'>⭐ 4.8</div>
                      <a class='btn-primary' expr:href='data:post.url'>عرض التفاصيل</a>
                    </div>
                  </div>
                </div>
              </b:loop>
            </b:includable>
          </b:widget>
        </b:section>
      </div>
    </main>

    <footer style='text-align: center; padding: 50px 0; border-top: 1px solid #eee; margin-top: 100px;'>
      <div class='container'>
        <p>© 2026 AI Community - جميع الحقوق محفوظة</p>
      </div>
    </footer>
  </body>
</html>`;
