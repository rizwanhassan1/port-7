import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col md:flex-row items-center justify-center min-h-[80vh] px-6 gap-10 bg-blue-100">
      
      {/* Left Side - Text */}
      <div className="flex-1 text-center md:text-left space-y-6">
        {/* Main Heading */}
        <h1 className="text-5xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Crafting Intelligent Solutions with AI
        </h1>

        {/* Sub-header / Tagline */}
        <h2 className="text-xl text-gray-600">
          Designing innovative AI-driven applications to transform data into actionable insights
        </h2>

        {/* Paragraph 1 */}
        <p className="text-gray-700 text-lg leading-relaxed">
          As an <span className="font-semibold">AI Developer</span>, I specialize in building 
          intelligent systems that leverage <strong>Machine Learning, Deep Learning, and NLP</strong>. 
          My focus is on creating applications that automate processes, provide valuable insights, 
          and enhance user experiences.
        </p>

        {/* Paragraph 2 */}
        <p className="text-gray-700 text-lg leading-relaxed">
          With hands-on experience in <strong>TensorFlow, PyTorch, and Next.js</strong>, 
          I design scalable, efficient, and robust AI solutions. From predictive analytics 
          to AI-powered platforms, my projects aim to deliver meaningful impact for businesses 
          and users alike.
        </p>

        {/* Paragraph 3 */}
        <p className="text-gray-700 text-lg leading-relaxed">
          I am passionate about exploring the latest innovations in 
          <span className="font-semibold"> Generative AI, Computer Vision, and NLP</span>. 
          My goal is to develop human-centric AI solutions that push the boundaries 
          of technology and drive real-world progress.
        </p>
      </div>

      {/* Right Side - Image */}
      <div className="flex-1 flex justify-center md:justify-end">
        <Image
          src="/new.jpg"  // Apni image yahan daalein
          alt="AI Developer Illustration"
          width={400}
          height={400}
          className="rounded-xl shadow-lg"
        />
      </div>
    </div>
  );
}
