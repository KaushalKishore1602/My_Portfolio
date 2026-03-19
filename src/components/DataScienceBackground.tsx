import { useEffect, useRef } from "react";

const elements = [
  // Statistics Formulas
  "y = mx + c", "P(A|B) = [P(B|A)P(A)]/P(B)", "σ = √Σ(x-μ)²/N", "z = (x-μ)/σ", "v = s/t",
  "f(x) = 1/(σ√2π) e^-(x-μ)²/(2σ²)", "Σ x_i / n", "nCr = n! / r!(n-r)!",
  // Machine Learning Code
  "model.fit(X_train, y_train)", "pd.read_csv('data.csv')", "plt.plot(x, y)", "KMeans(n_clusters=3)",
  "train_test_split(X, y)", "df.describe()", "tf.keras.layers.Dense(64)", "optim.step()",
  "loss_fn = nn.CrossEntropyLoss()", "df.groupby('category').mean()",
  // Algorithms & Concepts
  "Gradient Descent", "Random Forest", "Neural Network", "Naive Bayes", "SVM", "XGBoost",
  "Convolutional Layer", "Backpropagation", "Bias-Variance Tradeoff", "Data Engineering",
  // Mathematical Symbols
  "Σ (Sigma)", "Π (Pi)", "λ (Lambda)", "Θ (Theta)", "Ω (Omega)", "∞ (Infinity)"
];

const DataScienceBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    const items: {
      x: number;
      y: number;
      text: string;
      speed: number;
      opacity: number;
      fontSize: number;
      pulse: number;
    }[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const count = 35; // Slightly more elements
    for (let i = 0; i < count; i++) {
       items.push({
         x: Math.random() * canvas.width,
         y: Math.random() * canvas.height,
         text: elements[Math.floor(Math.random() * elements.length)],
         speed: 0.15 + Math.random() * 0.4, // Slower for readability
         opacity: Math.random() * 0.4 + 0.15, // Higher base opacity
         fontSize: Math.floor(Math.random() * 8) + 14, // Slightly larger
         pulse: Math.random() * Math.PI,
       });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const isDark = document.documentElement.classList.contains("dark");
      
      const primaryColor = "34, 211, 238"; // Cyber Cyan
      const accentColor = "167, 139, 250"; // Neon Violet

      items.forEach((item, i) => {
        item.y -= item.speed;
        item.pulse += 0.01;
        
        if (item.y < -50) {
          item.y = canvas.height + 50;
          item.x = Math.random() * canvas.width;
          item.text = elements[Math.floor(Math.random() * elements.length)];
        }

        const baseColor = i % 2 === 0 ? primaryColor : accentColor;
        const currentOpacity = item.opacity * (0.6 + Math.abs(Math.sin(item.pulse)) * 0.4);
        
        ctx.font = `600 ${item.fontSize}px 'Fira Code', monospace`;
        ctx.shadowBlur = 4;
        ctx.shadowColor = `rgba(${baseColor}, ${currentOpacity * 0.5})`;
        ctx.fillStyle = `rgba(${baseColor}, ${currentOpacity})`;
        ctx.fillText(item.text, item.x, item.y);
        ctx.shadowBlur = 0;
      });

      animationId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="fixed inset-0 pointer-events-none z-0 opacity-50" 
      style={{ filter: "blur(0.5px)" }}
    />
  );
};

export default DataScienceBackground;
