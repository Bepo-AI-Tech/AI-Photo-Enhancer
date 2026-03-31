import React, { useState, useRef, useEffect } from 'react';
import { Upload, Image as ImageIcon, Video, Wand2, Download, Sparkles, CheckCircle2, ArrowLeft, Sliders, Play, MonitorPlay } from 'lucide-react';

const App = () => {
  const [activeTab, setActiveTab] = useState('image'); // 'image' or 'video'
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const fileInputRef = useRef(null);

  // Handle file selection
  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setPreviewUrl(URL.createObjectURL(selectedFile));
      setIsFinished(false);
      setProgress(0);
    }
  };

  // Trigger file input click
  const triggerFileInput = () => {
    fileInputRef.current.click();
  };

  // Simulate AI processing
  const handleEnhance = () => {
    if (!file) return;
    
    setIsProcessing(true);
    setProgress(0);
    
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsProcessing(false);
          setIsFinished(true);
          return 100;
        }
        // Randomize progress increments for realism
        return prev + Math.floor(Math.random() * 15) + 5;
      });
    }, 500); // Update every 500ms
  };

  // Reset tool
  const handleReset = () => {
    setFile(null);
    setPreviewUrl(null);
    setIsProcessing(false);
    setProgress(0);
    setIsFinished(false);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans" dir="rtl">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <Sparkles className="h-8 w-8 text-blue-500" />
              <span className="text-2xl font-bold bg-gradient-to-l from-blue-400 to-purple-500 bg-clip-text text-transparent">
                وضوح
              </span>
            </div>
            <div className="hidden md:flex items-center space-x-8 space-x-reverse">
              <a href="#home" className="text-slate-300 hover:text-white transition">الرئيسية</a>
              <a href="#features" className="text-slate-300 hover:text-white transition">المميزات</a>
              <a href="#tool" className="text-slate-300 hover:text-white transition">جرب الآن</a>
            </div>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-full font-medium transition shadow-lg shadow-blue-500/30">
              تسجيل الدخول
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative pt-20 pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-slate-950 to-slate-950"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
            ارتقِ بجودة <span className="text-transparent bg-clip-text bg-gradient-to-l from-blue-400 to-purple-500">الصور والفيديو</span><br/>بتقنية الذكاء الاصطناعي
          </h1>
          <p className="mt-4 text-xl text-slate-400 max-w-2xl mx-auto mb-10">
            أداة "وضوح" تمنحك القدرة على تكبير الصور، إزالة التشويش، وتحسين جودة الفيديوهات لتصبح فائقة الدقة بنقرة واحدة فقط.
          </p>
          <div className="flex justify-center gap-4">
            <a href="#tool" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white px-8 py-4 rounded-full font-bold text-lg flex items-center gap-2 transition transform hover:scale-105 shadow-xl shadow-purple-500/20">
              <Wand2 className="w-5 h-5" />
              ابدأ التحسين مجاناً
            </a>
          </div>
        </div>
      </section>

      {/* Main Tool Section */}
      <section id="tool" className="py-20 bg-slate-900 border-y border-slate-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">جرب الأداة الآن</h2>
            <p className="text-slate-400">اختر نوع الملف الذي تريد تحسينه وارفع ملفك لترى السحر.</p>
          </div>

          <div className="bg-slate-950 rounded-3xl shadow-2xl border border-slate-800 overflow-hidden">
            {/* Tabs */}
            <div className="flex border-b border-slate-800">
              <button
                onClick={() => { setActiveTab('image'); handleReset(); }}
                className={`flex-1 py-4 flex items-center justify-center gap-2 font-medium text-lg transition ${
                  activeTab === 'image' 
                    ? 'bg-slate-900 text-blue-400 border-b-2 border-blue-500' 
                    : 'text-slate-400 hover:bg-slate-900/50 hover:text-slate-200'
                }`}
              >
                <ImageIcon className="w-5 h-5" />
                تحسين صورة
              </button>
              <button
                onClick={() => { setActiveTab('video'); handleReset(); }}
                className={`flex-1 py-4 flex items-center justify-center gap-2 font-medium text-lg transition ${
                  activeTab === 'video' 
                    ? 'bg-slate-900 text-purple-400 border-b-2 border-purple-500' 
                    : 'text-slate-400 hover:bg-slate-900/50 hover:text-slate-200'
                }`}
              >
                <Video className="w-5 h-5" />
                تحسين فيديو
              </button>
            </div>

            <div className="p-8">
              {/* Upload State */}
              {!file && (
                <div 
                  className="border-2 border-dashed border-slate-700 hover:border-blue-500 rounded-2xl p-12 text-center cursor-pointer transition bg-slate-900/50 hover:bg-slate-900 flex flex-col items-center justify-center min-h-[400px]"
                  onClick={triggerFileInput}
                >
                  <div className="bg-slate-800 p-4 rounded-full mb-4">
                    <Upload className="w-10 h-10 text-blue-400" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">اسحب وأفلت الملف هنا أو انقر للاختيار</h3>
                  <p className="text-slate-500 text-sm mb-6">
                    {activeTab === 'image' ? 'يدعم JPG, PNG, WEBP (الحد الأقصى 10MB)' : 'يدعم MP4, MOV, AVI (الحد الأقصى 50MB)'}
                  </p>
                  <button className="bg-slate-800 hover:bg-slate-700 text-white px-6 py-2 rounded-lg transition font-medium">
                    تصفح الملفات
                  </button>
                  <input 
                    type="file" 
                    ref={fileInputRef} 
                    onChange={handleFileChange} 
                    className="hidden" 
                    accept={activeTab === 'image' ? "image/*" : "video/*"}
                  />
                </div>
              )}

              {/* Processing & Result State */}
              {file && (
                <div className="flex flex-col lg:flex-row gap-8">
                  {/* Preview Area */}
                  <div className="flex-1">
                    <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden relative min-h-[300px] flex items-center justify-center">
                      {activeTab === 'image' ? (
                        <img 
                          src={previewUrl} 
                          alt="Preview" 
                          className={`max-w-full max-h-[500px] object-contain transition-all duration-1000 ${isFinished ? 'filter contrast-125 saturate-110 brightness-105' : ''}`}
                        />
                      ) : (
                        <div className="relative w-full">
                           <video 
                            src={previewUrl} 
                            className={`w-full max-h-[500px] object-contain ${isFinished ? 'filter contrast-125 saturate-110 brightness-105' : ''}`}
                            controls={isFinished}
                          />
                          {!isFinished && (
                            <div className="absolute inset-0 bg-slate-950/40 flex items-center justify-center">
                               <MonitorPlay className="w-16 h-16 text-slate-300/50" />
                            </div>
                          )}
                        </div>
                      )}
                      
                      {/* Before/After Label for Images */}
                      {isFinished && activeTab === 'image' && (
                         <div className="absolute top-4 right-4 bg-green-500/90 text-white text-xs font-bold px-3 py-1 rounded-full backdrop-blur-sm shadow-lg">
                           النتيجة المُحسّنة (محاكاة)
                         </div>
                      )}
                    </div>
                  </div>

                  {/* Controls Area */}
                  <div className="w-full lg:w-80 flex flex-col justify-center">
                    <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
                      <h3 className="font-semibold text-lg mb-2 flex items-center gap-2">
                         <Sliders className="w-5 h-5 text-blue-400" />
                         إعدادات التحسين
                      </h3>
                      <p className="text-sm text-slate-400 mb-6 truncate">{file.name}</p>

                      {!isProcessing && !isFinished && (
                        <button 
                          onClick={handleEnhance}
                          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition shadow-lg shadow-blue-500/20"
                        >
                          <Wand2 className="w-5 h-5" />
                          بدء التحسين بالذكاء الاصطناعي
                        </button>
                      )}

                      {isProcessing && (
                        <div className="space-y-4">
                          <div className="flex justify-between text-sm text-slate-300 font-medium">
                            <span>جاري معالجة {activeTab === 'image' ? 'الصورة' : 'الفيديو'}...</span>
                            <span>{progress}%</span>
                          </div>
                          <div className="w-full bg-slate-800 rounded-full h-3 overflow-hidden border border-slate-700">
                            <div 
                              className="bg-gradient-to-l from-blue-500 to-purple-500 h-3 rounded-full transition-all duration-300 ease-out"
                              style={{ width: `${progress}%` }}
                            ></div>
                          </div>
                          <p className="text-xs text-slate-500 text-center animate-pulse">
                            يتم الآن تطبيق نماذج التعلم العميق...
                          </p>
                        </div>
                      )}

                      {isFinished && (
                        <div className="space-y-4">
                          <div className="bg-green-500/10 border border-green-500/30 p-4 rounded-xl flex items-center gap-3 text-green-400 mb-6">
                            <CheckCircle2 className="w-6 h-6 shrink-0" />
                            <div>
                              <p className="font-medium">اكتمل التحسين بنجاح!</p>
                              <p className="text-xs text-green-500/80">الجودة الآن 4K HD</p>
                            </div>
                          </div>
                          <button className="w-full bg-white hover:bg-slate-100 text-slate-900 py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition shadow-lg">
                            <Download className="w-5 h-5" />
                            تحميل النتيجة
                          </button>
                        </div>
                      )}

                      <button 
                        onClick={handleReset}
                        className="w-full mt-4 bg-slate-800 hover:bg-slate-700 text-slate-300 py-3 rounded-xl font-medium flex items-center justify-center gap-2 transition"
                      >
                        <ArrowLeft className="w-4 h-4" />
                        رفع ملف آخر
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">لماذا تختار منصة وضوح؟</h2>
            <p className="text-slate-400">نستخدم أحدث نماذج الذكاء الاصطناعي لتقديم أفضل النتائج الممكنة.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800 hover:border-blue-500/50 transition group">
              <div className="bg-blue-500/10 w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition">
                <ImageIcon className="w-7 h-7 text-blue-400" />
              </div>
              <h3 className="text-xl font-bold mb-3">تكبير الصور (Upscaling)</h3>
              <p className="text-slate-400 leading-relaxed">
                قم بتكبير صورك القديمة أو الصغيرة حتى 4 أضعاف حجمها الأصلي دون فقدان التفاصيل أو الجودة.
              </p>
            </div>
            
            {/* Feature 2 */}
            <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800 hover:border-purple-500/50 transition group">
              <div className="bg-purple-500/10 w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition">
                <Video className="w-7 h-7 text-purple-400" />
              </div>
              <h3 className="text-xl font-bold mb-3">تحسين إطارات الفيديو</h3>
              <p className="text-slate-400 leading-relaxed">
                زيادة عدد الإطارات (FPS) وتحسين دقة الفيديو ليصبح سلساً وواضحاً كأنه مصور بكاميرا حديثة.
              </p>
            </div>
            
            {/* Feature 3 */}
            <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800 hover:border-green-500/50 transition group">
              <div className="bg-green-500/10 w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition">
                <Sparkles className="w-7 h-7 text-green-400" />
              </div>
              <h3 className="text-xl font-bold mb-3">إزالة التشويش الذكية</h3>
              <p className="text-slate-400 leading-relaxed">
                تنظيف الصور والفيديوهات الملتقطة في إضاءة ضعيفة من النمش والتشويش بفضل خوارزميات التعلم العميق.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <Sparkles className="h-6 w-6 text-blue-500" />
            <span className="text-xl font-bold text-slate-200">وضوح</span>
          </div>
          <p className="text-slate-500 text-sm text-center md:text-right">
            © 2024 منصة وضوح لتحسين الوسائط بالذكاء الاصطناعي. جميع الحقوق محفوظة.
          </p>
          <div className="flex gap-4 text-sm text-slate-400">
            <a href="#" className="hover:text-white transition">شروط الاستخدام</a>
            <a href="#" className="hover:text-white transition">سياسة الخصوصية</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;