import React, { Children, useState } from "react";

const GeneratePage = () => {
  const [idea, setIdea] = useState("");
  const [sitemap, setSitemap] = useState([]);
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    setLoading(true);

    const prompt = `Generate a JSON sitemap for: ${idea}. Output as an array like
    ["Home", "About", {"Dashboard":["Profile","Setting"]}]`;

    const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization:
          "Bearer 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",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "meituan/longcat-flash-chat:free",
        messages: [
          {
            role: "user",
            content: `Generate a structured sitemap in clean JSON for: ${idea}.
            Only return raw JSON without any explaination or code block. No markdown, Just plain JSON.
            Examples:
            [
            "Home",
            "Features",
            {"Dashboard":["Profile","Settings"]}
            ]`,
          },
        ],
      }),
    });

    const data = await res.json();
    const text = data?.choices?.[0]?.message?.content || "";

    console.log(text);

    // [
    //   "Home",
    //   "Features",
    //   {
    //     "Dashboard": [
    //       "Profile",
    //       "Settings",
    //       "Baby Profile",
    //       "Growth Tracker",
    //       "Feeding Schedule",
    //       "Sleep Log"
    //     ]
    //   },
    //   {
    //     "Resources": [
    //       "Articles",
    //       "Expert Tips",
    //       "Video Guides",
    //       "FAQs"
    //     ]
    //   },
    //   {
    //     "Community": [
    //       "Forums",
    //       "Parent Stories",
    //       "Events"
    //     ]
    //   },
    //   "About Us",
    //   "Contact",
    //   "Privacy Policy",
    //   "Terms of Service"
    // ]

    try {
      const parsed = JSON.parse(text);
      console.log(parsed);

      setSitemap(parsed);
    } catch (err) {
      alert("cloudn`t parse a AI response");
    }

    setLoading(false);
    setIdea("");
  };

  // const student = {
  //   name: "prem",
  //   course : "frontEnd developper"
  // }

  // const entries = Object.entries(student);

  // console.log(entries);

  const renderTree = (node, depth = 0) => {
    if (typeof node === "string") {
      return (
        <div className={`pl-${depth * 4} flex items-center gap-2`}>
          <span>📄</span>
          <span>{node}</span>
        </div>
      );
    }

    return Object.entries(node).map(([folder, Children], i) => (
      <div key={i} className={`pl-${depth * 4} border-l border-white/20 ml-2`}>
        <div className="flex items-center gap-2 my-1">
          <span>📰</span>
          <span className="font-semibold">{folder}</span>
        </div>
        <div className="ml-4">
          {Children.map((child, index) => (
            <div key={index}>{renderTree(child, depth + 1)}</div>
          ))}
        </div>
      </div>
    ));
  };

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-[#15162c]
    to-[#0f0c29] text-white text-center p-6"
    >
      <h2 className="text-3xl font-bold mb-4">Describe your app</h2>

      <textarea
        value={idea}
        onChange={(e) => setIdea(e.target.value)}
        placeholder="E.g travel booking website with user dashboard"
        className="w-full max-w-2xl p-4 rounded border mb-4 bg-white/10 border-white/20"
      />

      <div>
        <button
          className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-full"
          disabled={loading}
          onClick={generate}
        >
          {loading ? "Generating..." : "Generate sitemap"}
        </button>
      </div>

      <div className="mt-10 max-w-2xl mx-auto flex items-center flex-col">
        <h3>Generate Sitemap</h3>

        <ul className="list-disc list-inside text-white/90">
          {sitemap.map((node, i) => (
            <div key={i}>{renderTree(node)}</div>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default GeneratePage;
