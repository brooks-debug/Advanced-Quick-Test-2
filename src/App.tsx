import React, { useState } from 'react';

// ==========================================
// 🎓 TEACHER SETTINGS
// ==========================================
const TEST_LEVEL = 'Advanced'; 
const TEST_UNIT = '2'; 

// Using your perfect Webhook URL to ensure 50-answer sync
const GOOGLE_WEBHOOK_URL = 'https://script.google.com/macros/s/AKfycbwcWwsVVKGA8m8yRP8HKfVFTjMRwl65Q0864wD0ViGKmxosQUT0iyPHMTnsbQO_hohg/exec'; 
// ==========================================

interface IconProps { className?: string; }
const IconBookOpen = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>;
const IconCheckCircle = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>;
const IconXCircle = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10"/><line x1="15" cy="9" x2="9" y2="15"/><line x1="9" cy="9" x2="15" y2="15"/></svg>;
const IconRotateCcw = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>;

interface Question { id: string; text: string; options: string[]; correct: number; explanation: string; }
interface Section { id: string; title: string; instructions: string; questions: Question[]; }

const testData: { sections: Section[] } = {
  sections: [
    {
      id: "grammar",
      title: "GRAMMAR",
      instructions: "Tick (✓) A, B, or C to complete the sentences.",
      questions: [
        { id: "g1", text: "1. ________ an event going on at the leisure centre down the street. It took us ages to find a parking space!", options: ["It's", "There's", "They're"], correct: 1, explanation: "We use 'there is/there's' to say that something exists or is happening." },
        { id: "g2", text: "2. You can learn to play any musical instrument if ________ practise enough.", options: ["they", "one", "you"], correct: 2, explanation: "'You' is commonly used as an impersonal pronoun to make general statements." },
        { id: "g3", text: "3. I couldn't answer the phone when you called because I ________ driving.", options: ["had", "was", "used to"], correct: 1, explanation: "Past Continuous (was driving) is used for an action in progress in the past." },
        { id: "g4", text: "4. I'm really pleased with this song – I wrote it ________.", options: ["ourselves", "yourself", "myself"], correct: 2, explanation: "The reflexive pronoun 'myself' is used because the subject is 'I'." },
        { id: "g5", text: "5. I ________ spend so much time practising the piano, but now I play for at least an hour a day.", options: ["didn't use to", "used to", "would"], correct: 0, explanation: "'Didn't use to' expresses a negative past habit that contrasts with the present." },
        { id: "g6", text: "6. We had finished dinner and we ________ TV when we heard the crash.", options: ["were watching", "watched", "had watched"], correct: 0, explanation: "Past Continuous ('were watching') sets the background scene for the interruption ('heard')." },
        { id: "g7", text: "7. ________ really should consider allowing teenagers to participate in the competition.", options: ["There", "It", "They"], correct: 2, explanation: "'They' is used as a generic pronoun to refer to authorities, organizations, or people in general." },
        { id: "g8", text: "8. I ________ waiting for almost an hour when the bus finally arrived.", options: ["had been", "'m", "was"], correct: 0, explanation: "Past Perfect Continuous ('had been waiting') describes an ongoing action leading up to a specific past moment." },
        { id: "g9", text: "9. ________ going to be scorching hot today. Take sun cream and a bottle of water with you.", options: ["One's", "It's", "There's"], correct: 1, explanation: "We use 'It' as an empty subject to talk about the weather." },
        { id: "g10", text: "10. He put the suitcase next to ________ on the seat of the train.", options: ["them", "himself", "him"], correct: 2, explanation: "After prepositions of place (next to), we use object pronouns ('him'), not reflexive pronouns." },
        { id: "g11", text: "11. I ________ to like cycling to work, but I can't do that with my new job as it's too far.", options: ["used", "would", "did"], correct: 0, explanation: "We use 'used to' (not 'would') for past states like 'like'." },
        { id: "g12", text: "12. When I got to work, I saw that all the desks ________ moved.", options: ["had been", "been", "has"], correct: 0, explanation: "Past Perfect Passive ('had been moved') is used because the action was completed before getting to work." },
        { id: "g13", text: "13. I'm afraid my neighbour and I don't get on particularly well with ________.", options: ["oneself", "another", "one another"], correct: 2, explanation: "'One another' means the same as 'each other'." },
        { id: "g14", text: "14. My flatmates and I ________ go to the cinema every Sunday afternoon.", options: ["used to", "use to", "were used to"], correct: 0, explanation: "'Used to' expresses a regular past habit that is no longer true." },
        { id: "g15", text: "15. Oh dear. Someone's left ________ card in the cash machine!", options: ["they", "their", "ones"], correct: 1, explanation: "We use 'their' as a gender-neutral singular pronoun referring back to 'someone'." },
        { id: "g16", text: "16. My younger cousin Amélie ________ always calling me to ask for help with her homework.", options: ["used to", "would", "was"], correct: 2, explanation: "Past Continuous + 'always' expresses annoyance at a repeated past action." },
        { id: "g17", text: "17. Do you often go to the theatre ________?", options: ["ourselves", "by myself", "by yourself"], correct: 2, explanation: "'By yourself' means 'on your own' or 'alone'." },
        { id: "g18", text: "18. We ________ sleeping deeply when the hotel fire alarm went off, so we got a terrible fright!", options: ["was", "used", "were"], correct: 2, explanation: "Past Continuous plural form: 'We were sleeping'." },
        { id: "g19", text: "19. I think I'll give it a go. You know what ________ say – you have to learn some things yourself!", options: ["they", "we", "one"], correct: 0, explanation: "'They say' is a common generic phrase meaning 'people in general say'." },
        { id: "g20", text: "20. The door ________ behind me when I remembered that my keys were inside.", options: ["had just been shutting", "had just shut", "just shut"], correct: 1, explanation: "Past Perfect ('had just shut') emphasizes that the action was completed just before the realization." }
      ]
    },
    {
      id: "vocabulary",
      title: "VOCABULARY",
      instructions: "Highlight the correct word(s) A, B, or C.",
      questions: [
        { id: "v1", text: "21. Alain's not the best student in the class, but there is a ________ possibility that he'll get into university by sheer luck.", options: ["distant", "far", "remote"], correct: 2, explanation: "'A remote possibility' is a strong collocation meaning very unlikely." },
        { id: "v2", text: "22. ________ is a word that means the same thing, or nearly the same thing, as another word.", options: ["A synonym", "A phrasal verb", "An idiom"], correct: 0, explanation: "A synonym is a word that has the same meaning as another." },
        { id: "v3", text: "23. Emma yelled out in ________ when she failed for the tenth time to get her car started.", options: ["shock", "frustration", "disappointment"], correct: 1, explanation: "Frustration is the feeling of being annoyed because you cannot achieve what you want." },
        { id: "v4", text: "24. I love working with children. I find their ________ about new things fascinating!", options: ["curiosity", "awareness", "achievement"], correct: 0, explanation: "Curiosity is a strong desire to know or learn something." },
        { id: "v5", text: "25. I'm really sorry. I didn't mean to ________ your feelings.", options: ["damage", "pounce on", "hurt"], correct: 2, explanation: "'Hurt someone's feelings' is a standard collocation." },
        { id: "v6", text: "26. We spent ________ hours over lunch. We had such a laugh discussing old memories!", options: ["a pair of", "a couple of", "an approximate"], correct: 1, explanation: "'A couple of hours' means a few hours." },
        { id: "v7", text: "27. I voted against the new law because I'm ________ opposed to it!", options: ["highly", "complete", "strongly"], correct: 2, explanation: "'Strongly opposed' is the correct adverb-adjective collocation." },
        { id: "v8", text: "28. Contrary to popular ________, pineapples do not grow on trees.", options: ["relief", "belief", "possibility"], correct: 1, explanation: "'Contrary to popular belief' is a fixed phrase." },
        { id: "v9", text: "29. It's important to consider the bigger ________ before we look more closely at the details.", options: ["feeling", "letter", "picture"], correct: 2, explanation: "To look at 'the bigger picture' means to consider the overall situation." },
        { id: "v10", text: "30. I grew up in a remote village in Ireland. I had a wonderful ________.", options: ["childness", "childhood", "childom"], correct: 1, explanation: "Childhood is the correct noun for the state or period of being a child." },
        { id: "v11", text: "31. pick up", options: ["absorb", "remember", "forget"], correct: 0, explanation: "To 'pick up' information or skills means to absorb them." },
        { id: "v12", text: "32. concoct", options: ["create by mixing together", "take quickly", "boil continuously"], correct: 0, explanation: "To concoct means to create something (especially food or a story) by mixing ingredients." },
        { id: "v13", text: "33. rough", options: ["damaged", "approximate", "distant"], correct: 1, explanation: "In this context, a 'rough' guess or idea means approximate." },
        { id: "v14", text: "34. get over", options: ["recover", "forget", "accept"], correct: 0, explanation: "To 'get over' an illness or shock means to recover from it." },
        { id: "v15", text: "35. grab", options: ["imagine", "take quickly", "suddenly understand"], correct: 1, explanation: "To grab means to seize or take something quickly." },
        { id: "v16", text: "36. aware", options: ["awaredom", "awareness", "awarity"], correct: 1, explanation: "The abstract noun form of aware is awareness." },
        { id: "v17", text: "37. generous", options: ["generousment", "generousness", "generosity"], correct: 2, explanation: "The abstract noun form of generous is generosity." },
        { id: "v18", text: "38. remember", options: ["memory", "memorial", "memorising"], correct: 0, explanation: "The abstract noun associated with remember is memory." },
        { id: "v19", text: "39. achieve", options: ["achieveness", "achievedom", "achievement"], correct: 2, explanation: "The abstract noun form of achieve is achievement." },
        { id: "v20", text: "40. friend", options: ["friendship", "friendhood", "friendness"], correct: 0, explanation: "The abstract noun form of friend is friendship." }
      ]
    },
    {
      id: "pronunciation",
      title: "PRONUNCIATION",
      instructions: "Tick (✓) A, B, or C.",
      questions: [
        { id: "p1", text: "41. Which word has a different sound?", options: ["n<b>OW</b>", "t<b>OW</b>el", "kn<b>OW</b>"], correct: 2, explanation: "'Know' has the /əʊ/ sound, while 'now' and 'towel' have the /aʊ/ sound." },
        { id: "p2", text: "42. Which word has a different sound?", options: ["requ<b>I</b>re", "wr<b>I</b>ter", "inher<b>I</b>t"], correct: 2, explanation: "'Inherit' has the short /ɪ/ sound, while 'require' and 'writer' have the /aɪ/ sound." },
        { id: "p3", text: "43. Which word has a different sound?", options: ["w<b>OR</b>ld", "f<b>OR</b>m", "th<b>IR</b>d"], correct: 1, explanation: "'Form' has the /ɔː/ sound, while 'world' and 'third' have the /ɜː/ sound." },
        { id: "p4", text: "44. Which word has a different sound?", options: ["<b>WH</b>o", "<b>WH</b>en", "<b>WH</b>y"], correct: 0, explanation: "'Who' is pronounced with a /h/ sound, while 'when' and 'why' have a /w/ sound." },
        { id: "p5", text: "45. Which word has a different sound?", options: ["<b>S</b>ee", "<b>S</b>ense", "<b>S</b>urely"], correct: 2, explanation: "'Surely' starts with the /ʃ/ sound (sh), while the others start with /s/." },
        { id: "p6", text: "46. Which is the correctly stressed syllable?", options: ["<b>POSS</b>ibility", "possi<b>BIL</b>ity", "possibili<b>TY</b>"], correct: 1, explanation: "The stress is on the third syllable: poss-i-BIL-i-ty." },
        { id: "p7", text: "47. Which is the correctly stressed syllable?", options: ["<b>RE</b>lationship", "re<b>LA</b>tionship", "rela<b>TION</b>ship"], correct: 1, explanation: "The stress is on the second syllable: re-LA-tion-ship." },
        { id: "p8", text: "48. Which is the correctly stressed syllable?", options: ["<b>COLL</b>ocation", "co<b>LLO</b>cation", "collo<b>CA</b>tion"], correct: 2, explanation: "The stress is on the third syllable: col-lo-CA-tion." },
        { id: "p9", text: "49. Which is the correctly stressed syllable?", options: ["me<b>TA</b>phorically", "meta<b>PHOR</b>ically", "metaphori<b>CAL</b>ly"], correct: 1, explanation: "The stress is on the third syllable: met-a-PHOR-i-cal-ly." },
        { id: "p10", text: "50. Which is the correctly stressed syllable?", options: ["<b>NEIGH</b>bourhood", "neigh<b>BOUR</b>hood", "neighbour<b>HOOD</b>"], correct: 0, explanation: "The stress is on the first syllable: NEIGH-bour-hood." }
      ]
    }
  ]
};

export default function App() {
  const [view, setView] = useState('start');
  const [student, setStudent] = useState({ name: '', class: '' });
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<string | null>(null);

  const totalQuestions = testData.sections.reduce((acc, s) => acc + s.questions.length, 0);

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    if (student.name.trim()) { setView('test'); window.scrollTo(0, 0); }
  };

  const calculateScore = () => {
    let score = 0;
    testData.sections.forEach(s => s.questions.forEach(q => { if (answers[q.id] === q.correct) score++; }));
    return score;
  };

  const handleFinishTest = async () => {
    const scoreVal = calculateScore();
    const detailsArray = testData.sections.flatMap(section => 
      section.questions.map(q => {
        const studentAns = answers[q.id];
        const choice = studentAns !== undefined ? ['A','B','C'][studentAns] : 'Blank';
        return studentAns === q.correct ? '✓' : `X(${choice})`;
      })
    );

    if (GOOGLE_WEBHOOK_URL) {
      setIsSubmitting(true);
      const formData = new FormData();
      formData.append('name', student.name);
      formData.append('className', student.class || 'N/A');
      formData.append('level', TEST_LEVEL);
      formData.append('unit', TEST_UNIT);
      formData.append('score', String(scoreVal));
      formData.append('total', String(totalQuestions));
      formData.append('percentage', ((scoreVal / totalQuestions) * 100).toFixed(0) + '%');
      formData.append('details', JSON.stringify(detailsArray)); 
      try {
        await fetch(GOOGLE_WEBHOOK_URL, { method: 'POST', mode: 'no-cors', body: formData });
        setSubmitStatus('success');
      } catch (e) { setSubmitStatus('error'); }
      setIsSubmitting(false);
    }
    setView('results');
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-slate-100 font-sans pb-20 text-slate-800 selection:bg-indigo-200">
      <header className="bg-indigo-700 text-white shadow-md sticky top-0 z-50 p-6">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3 w-full sm:w-auto justify-center sm:justify-start">
            <IconBookOpen className="w-8 h-8 text-indigo-200" />
            <h1 className="text-2xl font-bold tracking-tight">English File <span className="font-light lowercase">{TEST_LEVEL}</span></h1>
          </div>
          {view === 'test' && <div className="bg-indigo-800/50 py-2 px-4 rounded-full text-sm self-center">Progress: {Object.keys(answers).length} / {totalQuestions}</div>}
        </div>
      </header>

      <main className="max-w-3xl mx-auto p-4 mt-12 text-left">
        {view === 'start' && (
          <div className="bg-white p-10 rounded-2xl shadow-xl max-w-md mx-auto border border-slate-200 text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-2xl font-black mb-8 uppercase tracking-tight text-slate-800">QUICK TEST UNIT {TEST_UNIT}</h2>
            <form onSubmit={handleStart} className="space-y-6 text-left">
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-2 px-1 uppercase tracking-wider">Student Name</label>
                <input placeholder="Enter name" className="w-full p-4 border-2 border-slate-100 rounded-xl focus:border-indigo-500 outline-none transition-all font-medium bg-slate-50" required onChange={e => setStudent({...student, name: e.target.value})} />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-2 px-1 uppercase tracking-wider">Class / Group</label>
                <input placeholder="e.g. Sonaca 3" className="w-full p-4 border-2 border-slate-100 rounded-xl focus:border-indigo-500 outline-none transition-all font-medium bg-slate-50" onChange={e => setStudent({...student, class: e.target.value})} />
              </div>
              <button className="w-full bg-indigo-600 text-white font-bold py-4 rounded-xl hover:bg-indigo-700 shadow-lg uppercase tracking-widest transition-all">Start Test</button>
            </form>
          </div>
        )}

        {view === 'test' && (
          <div className="space-y-6 animate-in fade-in duration-700">
            {testData.sections.map((section) => (
              <div key={section.id} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="bg-slate-50 border-b p-6 text-center border-slate-100">
                  <h3 className="text-xl font-bold text-indigo-950 uppercase tracking-widest">{section.title}</h3>
                  <p className="text-sm text-slate-400 italic mt-1 font-medium">{section.instructions}</p>
                </div>
                <div className="divide-y divide-slate-50">
                  {section.questions.map((q) => (
                    <div key={q.id} className="p-6 hover:bg-slate-50/50 transition-colors">
                      <p className="font-bold text-slate-800 mb-4 whitespace-pre-wrap text-left text-lg leading-relaxed">{q.text}</p>
                      <div className="space-y-3">
                        {q.options.map((option, optIndex) => (
                          <label key={optIndex} className={`flex items-center p-4 rounded-xl cursor-pointer border-2 transition-all ${answers[q.id] === optIndex ? 'border-indigo-500 bg-indigo-50 font-bold shadow-sm' : 'border-slate-100 hover:bg-slate-50'}`}>
                            <input type="radio" checked={answers[q.id] === optIndex} onChange={() => setAnswers(prev => ({ ...prev, [q.id]: optIndex }))} className="mr-4 w-5 h-5 accent-indigo-600 shadow-none border-0" />
                            <span className="font-semibold text-slate-400 mr-2 uppercase">{['A','B','C'][optIndex]}.</span> 
                            <span className="text-slate-700 text-left" dangerouslySetInnerHTML={{ __html: option }}></span>
                          </label>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            <button onClick={handleFinishTest} disabled={isSubmitting} className="w-full mt-8 bg-emerald-600 text-white font-black py-6 rounded-2xl shadow-lg hover:bg-emerald-700 uppercase tracking-widest flex justify-center items-center gap-3 transition-all transform active:scale-95 shadow-emerald-200">
              {isSubmitting ? 'Saving Results...' : 'Finish & Submit Test'}
            </button>
          </div>
        )}

        {view === 'results' && (
          <div className="max-w-3xl mx-auto space-y-8 animate-in zoom-in-95 duration-500 pb-20 text-center">
            <div className="bg-white p-12 rounded-[3rem] shadow-2xl border border-slate-100 relative">
              <div className="absolute top-0 left-0 w-full h-3 bg-indigo-600 rounded-t-[3rem]"></div>
              <h2 className="text-slate-400 font-bold uppercase tracking-widest text-xs">Final Result</h2>
              <div className="text-8xl font-black text-indigo-600 my-6 tracking-tighter">{calculateScore()} <span className="text-3xl text-slate-300">/ {totalQuestions}</span></div>
              <p className="text-2xl font-bold text-slate-700 tracking-tight uppercase border-b border-slate-100 pb-4 inline-block">{student.name}</p>
              {submitStatus === 'success' && <div className="mt-8 flex justify-center"><div className="bg-emerald-50 text-emerald-700 px-6 py-3 rounded-full font-bold flex items-center gap-2 border border-emerald-100 uppercase tracking-widest text-xs"><IconCheckCircle className="w-5 h-5" /> Saved to Gradebook</div></div>}
              <button onClick={() => window.location.reload()} className="mt-8 flex items-center gap-2 mx-auto text-indigo-600 font-bold hover:underline uppercase tracking-widest text-sm"><IconRotateCcw className="w-5 h-5" /> Restart Test</button>
            </div>

            <div className="bg-white rounded-3xl shadow-lg p-8 border border-slate-200 text-left">
              <h3 className="text-2xl font-black text-slate-800 border-b border-slate-100 pb-4 mb-8 uppercase text-center sm:text-left tracking-tight">Test Review</h3>
              <div className="space-y-12">
                {testData.sections.map((section) => (
                  <div key={section.id} className="space-y-6">
                    <h4 className="text-xl font-bold text-indigo-950 bg-indigo-50 inline-block px-4 py-1 rounded-lg uppercase tracking-wider">{section.title}</h4>
                    <div className="space-y-6">
                      {section.questions.map((q) => {
                        const studentAnswer = answers[q.id];
                        const isCorrect = studentAnswer === q.correct;
                        return (
                          <div key={q.id} className={`p-6 rounded-2xl border-2 ${isCorrect ? 'border-emerald-100 bg-emerald-50/20' : 'border-red-100 bg-red-50/20'}`}>
                            <p className="font-bold text-slate-800 mb-4 whitespace-pre-wrap text-left">{q.text}</p>
                            <div className="space-y-2 mb-4">
                              {q.options.map((opt, i) => {
                                const isThisCorrect = i === q.correct;
                                const isThisSelected = i === studentAnswer;
                                let style = "border-slate-100 text-slate-400 opacity-60";
                                if (isThisCorrect) style = "bg-emerald-50 border-emerald-500 text-emerald-950 font-bold shadow-sm scale-[1.02]";
                                else if (isThisSelected) style = "bg-red-50 border-red-500 text-red-950 font-bold";
                                return (
                                  <div key={i} className={`p-4 rounded-xl border flex justify-between items-center transition-all ${style}`}>
                                    <span>
                                      <span className="mr-2 font-bold uppercase text-slate-400">{['A','B','C'][i]}.</span> 
                                      <span dangerouslySetInnerHTML={{ __html: opt }}></span>
                                    </span>
                                    {isThisCorrect && <IconCheckCircle className="w-6 h-6 text-emerald-600 flex-shrink-0" />}
                                    {isThisSelected && !isThisCorrect && <IconXCircle className="w-6 h-6 text-red-600 flex-shrink-0" />}
                                  </div>
                                );
                              })}
                            </div>
                            <div className="p-4 bg-white rounded-xl border border-slate-100 shadow-sm text-sm text-slate-700">
                              <span className="font-black text-indigo-950 uppercase text-xs tracking-widest border-b border-indigo-100 pb-1 mb-2 inline-block">Explanation:</span> 
                              <p className="mt-1 text-slate-600 text-left italic font-medium leading-relaxed">{q.explanation}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}