/* The "Make your own" page: the prompt people copy, and the notes on the pictures of the tool. */
const PROMPT=`I want you to build me a simple personal tool called Something I Do (SID). I will open it every day on my phone or computer.

**The idea behind it**

Something I Do is about taking it one day at a time and being in the present. Control what you can control and, at least for the moment, try not to bother about things that are beyond your control. Do not worry too much about what you skipped or failed at yesterday. Look to today and try to make a little progress if you can. Start again tomorrow if today was difficult.

**Before you build it, ask me these questions, one at a time**

1. What is your goal? It can be anything, such as fitness, learning a language or writing a book.
2. Do you have a plan you want to follow? You can upload it, paste it or type it in. For fitness, this could be a workout plan, a meal plan or both.
3. Does each activity in your plan have a fixed weekday, or should they follow each other in order?
4. What do you want to do or record on a normal day?
5. Is there a number you want to follow over time, such as weight, pages written or hours practiced? You can say no.
6. Do you want to change any of the Reflect questions below?
7. What do you want to call your tool? If I have no name in mind, call it Something I Do.

If I don't have a plan yet, help me write a simple one to start with. Then tell me what you are going to build, and wait for me to say yes.

**The pages**

**Today**
- Show today's date and what my plan says for today.
- Let me tick off what I did and type in the details I want to record. If I recorded the same thing before, show me what I did last time.
- Let me swap today's activity for another one, or mark today as a lighter day or a rest day. For each activity, write a shorter version for lighter days.
- Let me record more than one activity in a day.
- Let me mark something as done even if I did only part of it.
- If I miss a day, do not mark it as failed or ask me to catch up. Carry on with whatever comes next in my plan.
- Let me fill in or correct an earlier day.
- Let me record my mood and energy from 1 to 5, my hours of sleep, and a short note.
- Show a short summary of my last 7 days.

**Reflect**
- Morning: What are you thankful for? What do you want? What will you do today?
- Evening: What is bothering you today? How was your day, from 1 to 5?
- Every question is optional, and blank answers are fine.
- Let me read my past entries.

**Plan**
- Show my goal and my full plan.
- Let me change them whenever I need to, without losing my past entries.

**Progress**
- Add this page only if I gave you a number to follow. Let me enter it whenever I like, and show it on a simple chart.
- If what I record on Today adds to the number I follow, update that number for me.

**How it should work**
- Keep the design simple and easy to use on a phone, with large buttons.
- Save my entries automatically, so they are still there when I close the tool and come back. If you cannot do that here, tell me before you build it.
- Keep my entries private. Tell me where they are stored and who can see them.
- Let me download everything I have entered as a file.
- Use plain and friendly words.

Start with your first question.`;

/* One picture for each page of the tool, 390 wide. Each note points at the spot x, y. It stands on the side of the picture nearest that spot,
   with an arrow. On a phone, the spots are numbered and the notes are a list below the picture. */
const TOUR={
 today:{h:1035,notes:[
  [376,102,'Start here. A gym day shows a workout, an active day shows a walk, and a rest day asks for nothing at all.'],
  [28,219,'Tick off each exercise and type in the weight and the reps. The grey numbers are from last time.'],
  [361,372,'This counts even if he skipped a few. I raised an objection and was overruled.'],
  [28,420,'He can pick a different workout here.'],
  [361,653,'Steps go in the box. For meals, he taps the button that is closest to the truth.'],
  [28,753,'A count of the last seven days. The days he missed are not listed anywhere. I have looked.'],
  [361,943,'He taps a number for his mood. Everything saves by itself.']]},
 reflect:{h:947,notes:[
  [361,197,'The morning starts with something he is thankful for. It can be very small.'],
  [28,289,'He can write anything he likes here. I have asked for a new centrifuge in mine.'],
  [361,392,'One or two things are enough. This box does not need a project plan.'],
  [28,538,'In the evening, he can write down a worry and leave it here for the night.'],
  [361,620,'He gives the day a number from 1 to 5. There is no decimal point. I asked.'],
  [28,748,'Older entries open with a tap.'],
  [361,850,'These two buttons save everything as CSV files that he can keep.']]},
 plan:{h:727,notes:[
  [28,142,'This is the workout plan he follows. He taps a name to see the exercises and what he lifted last time.'],
  [361,462,'The meal plan works the same way. When a plan stops working for him, he changes it, and the old entries stay.']]}
};
