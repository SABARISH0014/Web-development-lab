console.log(&quot;Workout Session Started&quot;);
setTimeout(() =&gt; {
console.log(&quot;Exercise 1: Jumping Jacks&quot;);
}, 1000);
setTimeout(() =&gt; {
console.log(&quot;Exercise 2: Push-ups&quot;);
}, 3000);
let count = 0;
let intervalId = setInterval(() =&gt; {
count++;
console.log(&quot; Keep Going! Round:&quot;, count);
if (count === 3) {
clearInterval(intervalId);
console.log(&quot;Workout Complete!&quot;);
}
}, 2000);