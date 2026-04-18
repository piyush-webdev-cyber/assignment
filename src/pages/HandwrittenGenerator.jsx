import { useState, useRef, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { FaDownload, FaFileImage, FaFilePdf, FaUndo, FaMagic } from 'react-icons/fa';
import Button from '../components/Button';
import './HandwrittenGenerator.css';

const HandwrittenGenerator = () => {
  const [text, setText] = useState('');
  const [fontSize, setFontSize] = useState(20);
  const [lineHeight, setLineHeight] = useState(1.6);
  const [pageWidth, setPageWidth] = useState(800);
  const [pagePadding, setPagePadding] = useState(40);
  const [isGenerating, setIsGenerating] = useState(false);
  const [previewImage, setPreviewImage] = useState(null);
  const canvasRef = useRef(null);
  const previewRef = useRef(null);
  const generatingRef = useRef(false);

  // Handwritten font families (using web fonts)
  const handwrittenFonts = [
    'Kalam', 'Caveat', 'Dancing Script', 'Permanent Marker', 
    'Shadows Into Light', 'Indie Flower', 'Amatic SC'
  ];
  const [selectedFont, setSelectedFont] = useState('Kalam');

  useEffect(() => {
    let isMounted = true;
    let timer = null;
    
    const generateHandwritten = async () => {
      if (!text || !text.trim()) {
        setIsGenerating(false);
        generatingRef.current = false;
        return;
      }

      // Prevent multiple simultaneous generations
      if (generatingRef.current) {
        return;
      }

    try {
      generatingRef.current = true;
      setIsGenerating(true);
      
      // Wait a bit to ensure DOM is ready
      await new Promise(resolve => setTimeout(resolve, 50));
      
      const canvas = canvasRef.current;
      if (!canvas) {
        console.warn('Canvas not found');
        setIsGenerating(false);
        generatingRef.current = false;
        return;
      }

      // Wait for fonts to be ready (with timeout)
      try {
        if (document.fonts && document.fonts.ready) {
          await Promise.race([
            document.fonts.ready,
            new Promise(resolve => setTimeout(resolve, 2000))
          ]);
        }
        // Additional wait to ensure fonts are loaded
        await new Promise(resolve => setTimeout(resolve, 300));
      } catch (error) {
        console.warn('Font ready check error:', error);
      }

      const ctx = canvas.getContext('2d');
      if (!ctx) {
        console.warn('Canvas context not available');
        setIsGenerating(false);
        generatingRef.current = false;
        return;
      }

      // Calculate approximate height needed first
      const lines = text.split('\n');
      const estimatedHeight = Math.max(
        lines.filter(l => l.trim()).length * fontSize * lineHeight + (pagePadding * 2),
        400
      );

      // Set canvas size - IMPORTANT: Set both width and height together to avoid clearing
      canvas.width = pageWidth;
      canvas.height = estimatedHeight;

      // Set background
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Use font - fonts are already loaded via HTML link in index.html
      // Set font with fallback
      ctx.font = `${fontSize}px "${selectedFont}", cursive, sans-serif`;
      ctx.fillStyle = '#000000'; // Use pure black for better visibility
      ctx.textBaseline = 'top';
      
      // Verify font is working by testing
      const testText = 'Test';
      const testMetrics = ctx.measureText(testText);
      console.log('Font test - width:', testMetrics.width, 'font:', ctx.font);
      
      // If font width is 0 or very small, font might not be loaded
      if (testMetrics.width < 10) {
        console.warn('Font might not be loaded, using fallback');
        ctx.font = `${fontSize}px Arial, sans-serif`;
        ctx.fillStyle = '#000000';
      }
      
      // Draw a simple test text first to verify canvas is working
      ctx.fillText('Test', 10, 10);
      console.log('Test text drawn at (10, 10)');
      
      // Also draw a simple line to verify drawing works
      ctx.strokeStyle = '#000000';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(10, 30);
      ctx.lineTo(100, 30);
      ctx.stroke();
      console.log('Test line drawn');

      // Split text into lines first to handle newlines (already calculated above)
      let x = pagePadding;
      let y = pagePadding;
      const maxWidth = pageWidth - (pagePadding * 2);
      const lineHeightPx = fontSize * lineHeight;
      
      console.log('Starting to draw text, lines:', lines.length, 'maxWidth:', maxWidth);

      // Seed for consistent randomization per word
      let seed = 0;
      const seededRandom = () => {
        seed = (seed * 9301 + 49297) % 233280;
        return seed / 233280;
      };

      lines.forEach((line, lineIndex) => {
        // Skip empty lines but add spacing
        if (line.trim() === '') {
          y += lineHeightPx;
          return;
        }

        const words = line.split(' ');
        words.forEach((word, wordIndex) => {
          if (word.trim() === '') return;

          seed = (lineIndex * 1000) + (wordIndex * 100) + word.length;
          const testText = word + ' ';
          const metrics = ctx.measureText(testText);
          const testWidth = metrics.width;

          // Check if word fits on current line
          if (x + testWidth > maxWidth && x > pagePadding) {
            x = pagePadding;
            y += lineHeightPx;
          }

          // Add realistic handwritten variation
          const randomX = (seededRandom() - 0.5) * 3; // Slight horizontal variation
          const randomY = (seededRandom() - 0.5) * 2; // Slight vertical variation
          const randomRotation = (seededRandom() - 0.5) * 0.08; // Slight rotation
          const randomScale = 0.95 + seededRandom() * 0.1; // Slight size variation

          // Draw text with handwritten variation
          ctx.save();
          ctx.translate(x + randomX, y + randomY);
          ctx.rotate(randomRotation);
          ctx.scale(randomScale, randomScale);
          ctx.fillStyle = '#000000'; // Ensure black color
          ctx.fillText(word, 0, 0);
          ctx.restore();

          x += testWidth;
          
          // Debug: log first few words
          if (lineIndex === 0 && wordIndex < 3) {
            console.log(`Drew word "${word}" at (${x}, ${y})`);
          }
        });

        // Move to next line after each line
        x = pagePadding;
        y += lineHeightPx;
      });

      // Adjust canvas height if needed (but don't clear content)
      const finalHeight = Math.max(y + lineHeightPx + pagePadding, 400);
      if (canvas.height !== finalHeight) {
        // Create a temporary canvas to preserve content
        const tempCanvas = document.createElement('canvas');
        tempCanvas.width = canvas.width;
        tempCanvas.height = canvas.height;
        const tempCtx = tempCanvas.getContext('2d');
        tempCtx.drawImage(canvas, 0, 0);
        
        // Resize original canvas
        canvas.height = finalHeight;
        
        // Restore content
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(tempCanvas, 0, 0);
      }
      
      console.log('Finished drawing, final height:', finalHeight, 'y position:', y);

      // Update preview using state
      // Small delay to ensure canvas is fully rendered
      await new Promise(resolve => setTimeout(resolve, 50));
      
      try {
        const imageDataUrl = canvas.toDataURL('image/png');
        console.log('Generated image data URL, length:', imageDataUrl.length);
        
        if (imageDataUrl && imageDataUrl.startsWith('data:image')) {
          setPreviewImage(imageDataUrl);
          console.log('Preview image set successfully');
        } else {
          console.error('Invalid image data URL');
        }
      } catch (error) {
        console.error('Error converting canvas to image:', error);
      }
      
      setIsGenerating(false);
      generatingRef.current = false;
    } catch (error) {
      console.error('Error in generateHandwritten:', error);
      setIsGenerating(false);
      generatingRef.current = false;
      setPreviewImage(null);
    }
    };

    if (text.trim()) {
      // Debounce the generation
      timer = setTimeout(() => {
        if (!isMounted) return;
        generateHandwritten().catch(error => {
          if (!isMounted) return;
          console.error('Error generating handwritten text:', error);
          setIsGenerating(false);
          generatingRef.current = false;
          setPreviewImage(null);
        });
      }, 500);
    } else {
      // Clear preview if text is empty
      setIsGenerating(false);
      generatingRef.current = false;
      setPreviewImage(null);
    }
    
    return () => {
      isMounted = false;
      if (timer) {
        clearTimeout(timer);
      }
    };
  }, [text, fontSize, lineHeight, selectedFont, pageWidth, pagePadding]);

  const downloadAsImage = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const link = document.createElement('a');
    link.download = 'handwritten-assignment.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const downloadAsPDF = async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    try {
      const { jsPDF } = await import('jspdf');
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'px',
        format: [canvas.width, canvas.height]
      });

      const imgData = canvas.toDataURL('image/png');
      pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
      pdf.save('handwritten-assignment.pdf');
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('PDF generation failed. Please try downloading as image instead.');
    }
  };

  const clearText = () => {
    setText('');
    setPreviewImage(null);
  };

  const sampleText = `Question 1: What is React?
Answer: React is a JavaScript library for building user interfaces. It allows developers to create reusable UI components and manage application state efficiently.

Question 2: Explain the concept of Virtual DOM.
Answer: Virtual DOM is a programming concept where a virtual representation of the UI is kept in memory and synced with the real DOM. This makes React fast and efficient.`;

  const loadSample = () => {
    setText(sampleText);
  };

  return (
    <div className="handwritten-generator">
      <section className="page-hero">
        <div className="container">
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="page-title">
              Handwritten <span className="gradient-text">Assignment Generator</span>
            </h1>
            <p className="page-subtitle">
              Convert your text into handwritten-style assignments
            </p>
          </motion.div>
        </div>
      </section>

      <section className="generator-section section">
        <div className="container">
          <div className="generator-container">
            <motion.div
              className="controls-panel"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="panel-title">Settings</h2>

              <div className="control-group">
                <label htmlFor="font">Handwriting Style</label>
                <select
                  id="font"
                  value={selectedFont}
                  onChange={(e) => setSelectedFont(e.target.value)}
                  className="control-input"
                >
                  {handwrittenFonts.map((font) => (
                    <option key={font} value={font}>
                      {font}
                    </option>
                  ))}
                </select>
              </div>

              <div className="control-group">
                <label htmlFor="fontSize">Font Size: {fontSize}px</label>
                <input
                  type="range"
                  id="fontSize"
                  min="14"
                  max="30"
                  value={fontSize}
                  onChange={(e) => setFontSize(Number(e.target.value))}
                  className="control-slider"
                />
              </div>

              <div className="control-group">
                <label htmlFor="lineHeight">Line Height: {lineHeight}</label>
                <input
                  type="range"
                  id="lineHeight"
                  min="1.2"
                  max="2.5"
                  step="0.1"
                  value={lineHeight}
                  onChange={(e) => setLineHeight(Number(e.target.value))}
                  className="control-slider"
                />
              </div>

              <div className="control-group">
                <label htmlFor="pageWidth">Page Width: {pageWidth}px</label>
                <input
                  type="range"
                  id="pageWidth"
                  min="600"
                  max="1200"
                  step="50"
                  value={pageWidth}
                  onChange={(e) => setPageWidth(Number(e.target.value))}
                  className="control-slider"
                />
              </div>

              <div className="control-group">
                <label htmlFor="pagePadding">Padding: {pagePadding}px</label>
                <input
                  type="range"
                  id="pagePadding"
                  min="20"
                  max="80"
                  step="10"
                  value={pagePadding}
                  onChange={(e) => setPagePadding(Number(e.target.value))}
                  className="control-slider"
                />
              </div>

              <div className="control-actions">
                <Button
                  variant="outline"
                  onClick={loadSample}
                  className="sample-btn"
                >
                  <FaMagic /> Load Sample
                </Button>
                <Button
                  variant="secondary"
                  onClick={clearText}
                  className="clear-btn"
                >
                  <FaUndo /> Clear
                </Button>
              </div>
            </motion.div>

            <motion.div
              className="editor-panel"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="editor-header">
                <h2 className="panel-title">Enter Your Assignment</h2>
                <div className="editor-actions">
                  <Button
                    onClick={downloadAsImage}
                    disabled={!text.trim() || isGenerating}
                    className="download-btn"
                  >
                    <FaFileImage /> Download Image
                  </Button>
                  <Button
                    onClick={downloadAsPDF}
                    disabled={!text.trim() || isGenerating}
                    variant="secondary"
                    className="download-btn"
                  >
                    <FaFilePdf /> Download PDF
                  </Button>
                </div>
              </div>

              <textarea
                className="text-editor"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Enter your assignment questions and answers here...

Example:
Question 1: What is React?
Answer: React is a JavaScript library for building user interfaces..."
                rows="15"
              />

              {isGenerating && (
                <div className="generating-indicator">
                  Generating handwritten text...
                </div>
              )}

              <div className="preview-container">
                <h3 className="preview-title">Preview</h3>
                <div ref={previewRef} className="preview-content">
                  {isGenerating ? (
                    <div className="preview-placeholder">
                      Generating preview...
                    </div>
                  ) : previewImage ? (
                    <img 
                      src={previewImage} 
                      alt="Handwritten preview" 
                      style={{
                        width: '100%',
                        height: 'auto',
                        border: '1px solid #ddd',
                        borderRadius: '8px',
                        display: 'block',
                        maxWidth: '100%'
                      }}
                      onError={(e) => {
                        console.error('Image load error:', e);
                        setPreviewImage(null);
                      }}
                      onLoad={() => {
                        console.log('Preview image loaded successfully');
                      }}
                    />
                  ) : !text.trim() ? (
                    <div className="preview-placeholder">
                      Enter text above to see handwritten preview
                    </div>
                  ) : (
                    <div className="preview-placeholder" style={{ color: '#ff6666' }}>
                      Preview not available. Check console for errors.
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="info-section section">
        <div className="container">
          <motion.div
            className="info-content"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title">How to Use</h2>
            <div className="info-steps">
              <div className="info-step">
                <div className="step-number">1</div>
                <h3>Enter Your Text</h3>
                <p>Type or paste your assignment questions and answers in the text editor</p>
              </div>
              <div className="info-step">
                <div className="step-number">2</div>
                <h3>Customize Style</h3>
                <p>Adjust font style, size, line height, and page settings to match your preference</p>
              </div>
              <div className="info-step">
                <div className="step-number">3</div>
                <h3>Preview & Download</h3>
                <p>Preview your handwritten assignment and download as PNG image or PDF</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <canvas ref={canvasRef} style={{ display: 'none' }} />
    </div>
  );
};

export default HandwrittenGenerator;

