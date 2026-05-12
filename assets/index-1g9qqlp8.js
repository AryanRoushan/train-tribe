(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=[{id:`chest`,name:`Chest`},{id:`back`,name:`Back`},{id:`shoulders`,name:`Shoulders`},{id:`biceps`,name:`Biceps`},{id:`triceps`,name:`Triceps`},{id:`legs`,name:`Legs (Quads & Hams)`},{id:`core`,name:`Core & Abs`}],t=[{id:`bench-press`,muscleId:`chest`,name:`Barbell Bench Press`,environments:[`gym`],videoUrl:`https://www.youtube.com/embed/rT7DgCr-3pg?autoplay=1&mute=1&loop=1&playlist=rT7DgCr-3pg&controls=0`,sets:`3-4 sets of 8-10 reps`,steps:[`Lie flat on the bench, with your eyes directly under the bar.`,`Grip the bar slightly wider than shoulder-width apart.`,`Unrack the bar and lower it slowly to your mid-chest.`,`Press the bar back up explosively to the starting position.`],posture:[`Keep your feet planted firmly on the ground.`,`Maintain a slight natural arch in your lower back.`,`Retract your scapula (pinch shoulder blades together).`],mistakes:[`Flaring elbows out to 90 degrees (keep them tucked at ~45 degrees).`,`Bouncing the bar off your chest.`,`Lifting your glutes off the bench.`],breathing:`Inhale as you lower the bar. Exhale forcefully as you press the bar up.`},{id:`machine-chest-press`,muscleId:`chest`,name:`Machine Chest Press`,environments:[`gym`],videoUrl:`https://www.youtube.com/embed/rT7DgCr-3pg?autoplay=1&mute=1&loop=1&playlist=rT7DgCr-3pg&controls=0`,sets:`3 sets of 10-15 reps`,steps:[`Adjust the seat so the handles align with your mid-chest.`,`Grip the handles and push forward until your arms are fully extended.`,`Slowly return to the starting position without letting the weight stack touch.`],posture:[`Keep your back flat against the pad.`,`Keep your chest up and shoulders down.`],mistakes:[`Rolling shoulders forward at the end of the press.`,`Using momentum instead of controlled movement.`],breathing:`Inhale as the handles come towards you. Exhale as you push away.`},{id:`push-up`,muscleId:`chest`,name:`Standard Push-up`,environments:[`home`,`gym`],videoUrl:`https://www.youtube.com/embed/vthMCtgVtFw?autoplay=1&mute=1&loop=1&playlist=vthMCtgVtFw&controls=0`,sets:`3 sets to failure (or 15-20 reps)`,steps:[`Start in a high plank position with hands slightly wider than shoulders.`,`Lower your body until your chest nearly touches the floor.`,`Push yourself back up to the starting position.`],posture:[`Keep your body in a straight line from head to heels.`,`Engage your core and squeeze your glutes.`,`Keep your head in a neutral position.`],mistakes:[`Sagging your hips or raising your glutes too high.`,`Flaring your elbows out completely.`,`Only doing half reps (not going low enough).`],breathing:`Inhale as you lower down. Exhale as you push up.`},{id:`lat-pulldown`,muscleId:`back`,name:`Lat Pulldown Machine`,environments:[`gym`],videoUrl:`https://www.youtube.com/embed/rT7DgCr-3pg?autoplay=1&mute=1&loop=1&playlist=rT7DgCr-3pg&controls=0`,sets:`4 sets of 10-12 reps`,steps:[`Sit down and adjust the knee pad so you are locked in.`,`Grab the bar with a wide overhand grip.`,`Pull the bar down towards your upper chest.`,`Slowly extend your arms back to the starting position.`],posture:[`Lean back slightly (about 15 degrees).`,`Keep your chest lifted and pull with your elbows.`],mistakes:[`Using body momentum to yank the weight down.`,`Pulling the bar behind the neck (can cause shoulder impingement).`],breathing:`Inhale as the bar goes up. Exhale as you pull the bar down.`},{id:`barbell-row`,muscleId:`back`,name:`Bent-Over Barbell Row`,environments:[`gym`],videoUrl:`https://www.youtube.com/embed/rT7DgCr-3pg?autoplay=1&mute=1&loop=1&playlist=rT7DgCr-3pg&controls=0`,sets:`3 sets of 8-10 reps`,steps:[`Stand over the bar and bend at the hips, keeping your back straight.`,`Grab the bar with an overhand grip.`,`Pull the bar up to your lower ribcage.`,`Lower the bar back down with control.`],posture:[`Keep your spine neutral and your core braced.`,`Bend your knees slightly for stability.`],mistakes:[`Rounding the lower back.`,`Standing too upright (turns it into a shrug).`],breathing:`Inhale at the bottom. Exhale as you row the weight up.`},{id:`pull-up`,muscleId:`back`,name:`Pull-up`,environments:[`gym`,`home`],videoUrl:`https://www.youtube.com/embed/vthMCtgVtFw?autoplay=1&mute=1&loop=1&playlist=vthMCtgVtFw&controls=0`,sets:`3 sets to failure`,steps:[`Grab the bar with an overhand grip, slightly wider than shoulder width.`,`Pull yourself up until your chin clears the bar.`,`Lower yourself back down with control.`],posture:[`Keep your chest up and pull with your elbows.`,`Engage your lats and core.`],mistakes:[`Using momentum to swing up.`,`Not going through the full range of motion.`],breathing:`Inhale at the bottom. Exhale as you pull yourself up.`},{id:`dumbbell-shoulder-press`,muscleId:`shoulders`,name:`Dumbbell Overhead Press`,environments:[`gym`],videoUrl:`https://www.youtube.com/embed/rT7DgCr-3pg?autoplay=1&mute=1&loop=1&playlist=rT7DgCr-3pg&controls=0`,sets:`3 sets of 8-12 reps`,steps:[`Sit on a bench with back support, holding a dumbbell in each hand at shoulder height.`,`Press the dumbbells overhead until your arms are fully extended.`,`Slowly lower the dumbbells back to shoulder height.`],posture:[`Keep your feet flat on the floor.`,`Keep your back pressed against the pad.`],mistakes:[`Arching the lower back excessively.`,`Clashing the dumbbells together at the top.`],breathing:`Inhale as you lower the weights. Exhale as you press up.`},{id:`cable-lateral-raise`,muscleId:`shoulders`,name:`Cable Lateral Raise`,environments:[`gym`],videoUrl:`https://www.youtube.com/embed/rT7DgCr-3pg?autoplay=1&mute=1&loop=1&playlist=rT7DgCr-3pg&controls=0`,sets:`4 sets of 12-15 reps`,steps:[`Stand next to a low cable pulley and grab the handle with the opposite hand.`,`Raise your arm out to the side until it is parallel with the floor.`,`Slowly lower the handle back down.`],posture:[`Keep a slight bend in your elbow.`,`Maintain an upright posture.`],mistakes:[`Using momentum by swinging your torso.`,`Lifting the handle higher than your shoulder.`],breathing:`Inhale as you lower the weight. Exhale as you raise the arm.`},{id:`pike-push-up`,muscleId:`shoulders`,name:`Pike Push-up`,environments:[`home`,`gym`],videoUrl:`https://www.youtube.com/embed/vthMCtgVtFw?autoplay=1&mute=1&loop=1&playlist=vthMCtgVtFw&controls=0`,sets:`3 sets of 10-15 reps`,steps:[`Start in a push-up position, then walk your feet towards your hands so your body forms an inverted V.`,`Lower your head towards the floor by bending your elbows.`,`Push back up to the inverted V position.`],posture:[`Keep your legs straight and hips high.`,`Look towards your toes to keep your spine neutral.`],mistakes:[`Letting your elbows flare out wide.`,`Dropping your hips (turns it into a regular push-up).`],breathing:`Inhale as you lower down. Exhale as you push up.`},{id:`barbell-curl`,muscleId:`biceps`,name:`Barbell Bicep Curl`,environments:[`gym`],videoUrl:`https://www.youtube.com/embed/rT7DgCr-3pg?autoplay=1&mute=1&loop=1&playlist=rT7DgCr-3pg&controls=0`,sets:`3 sets of 10-12 reps`,steps:[`Stand upright holding a barbell with an underhand grip.`,`Curl the bar up towards your chest, keeping your elbows locked at your sides.`,`Slowly lower the bar back to the starting position.`],posture:[`Keep your chest up and shoulders back.`,`Brace your core to prevent swinging.`],mistakes:[`Using momentum by swinging your lower back.`,`Letting the elbows drift forward.`],breathing:`Inhale as you lower the bar. Exhale as you curl the bar up.`},{id:`machine-preacher-curl`,muscleId:`biceps`,name:`Machine Preacher Curl`,environments:[`gym`],videoUrl:`https://www.youtube.com/embed/rT7DgCr-3pg?autoplay=1&mute=1&loop=1&playlist=rT7DgCr-3pg&controls=0`,sets:`3 sets of 12-15 reps`,steps:[`Adjust the seat so your armpits rest comfortably on the pad.`,`Grab the handles and curl the weight up.`,`Slowly extend your arms back down until they are almost fully straight.`],posture:[`Keep your triceps flat against the pad at all times.`,`Keep your wrists neutral.`],mistakes:[`Hyperextending the elbows at the bottom of the movement.`,`Lifting your chest off the pad.`],breathing:`Inhale as you extend your arms. Exhale as you curl the weight.`},{id:`band-curl`,muscleId:`biceps`,name:`Resistance Band Curl`,environments:[`home`,`gym`],videoUrl:`https://www.youtube.com/embed/vthMCtgVtFw?autoplay=1&mute=1&loop=1&playlist=vthMCtgVtFw&controls=0`,sets:`4 sets of 15-20 reps`,steps:[`Step on the middle of a resistance band and grab the handles.`,`Curl your hands towards your shoulders.`,`Slowly lower your hands back down.`],posture:[`Keep your elbows tucked into your sides.`,`Stand tall and engage your core.`],mistakes:[`Rushing the eccentric (lowering) phase.`,`Letting the band snap your arms back down.`],breathing:`Inhale as you lower the handles. Exhale as you curl them up.`},{id:`tricep-pushdown`,muscleId:`triceps`,name:`Tricep Rope Pushdown`,environments:[`gym`],videoUrl:`https://www.youtube.com/embed/rT7DgCr-3pg?autoplay=1&mute=1&loop=1&playlist=rT7DgCr-3pg&controls=0`,sets:`4 sets of 12-15 reps`,steps:[`Attach a rope to a high cable pulley.`,`Grab the rope and pull it down until your elbows are locked at your sides at 90 degrees.`,`Push the rope down until your arms are fully extended, spreading the rope at the bottom.`,`Slowly return to the 90-degree position.`],posture:[`Keep your chest up and lean slightly forward.`,`Keep your elbows glued to your sides.`],mistakes:[`Letting your elbows travel up towards your chest.`,`Using your shoulders to push the weight down.`],breathing:`Inhale as the rope comes up. Exhale as you push it down.`},{id:`overhead-cable-extension`,muscleId:`triceps`,name:`Overhead Cable Extension`,environments:[`gym`],videoUrl:`https://www.youtube.com/embed/rT7DgCr-3pg?autoplay=1&mute=1&loop=1&playlist=rT7DgCr-3pg&controls=0`,sets:`3 sets of 10-12 reps`,steps:[`Attach a rope to a high pulley. Turn your back to the machine and grab the rope behind your head.`,`Step forward to create tension.`,`Extend your arms straight out in front of you.`,`Slowly let the rope pull your hands back behind your head.`],posture:[`Keep your elbows pointing straight ahead, not flaring out.`,`Brace your core to maintain balance.`],mistakes:[`Moving your elbows excessively during the movement.`,`Arching your lower back.`],breathing:`Inhale as your hands go behind your head. Exhale as you extend your arms.`},{id:`bench-dips`,muscleId:`triceps`,name:`Bench Dips`,environments:[`home`,`gym`],videoUrl:`https://www.youtube.com/embed/vthMCtgVtFw?autoplay=1&mute=1&loop=1&playlist=vthMCtgVtFw&controls=0`,sets:`3 sets of 12-15 reps`,steps:[`Sit on the edge of a bench or chair with your hands next to your hips.`,`Walk your feet out and slide your glutes off the bench.`,`Lower your body by bending your elbows until they are at a 90-degree angle.`,`Push yourself back up to the starting position.`],posture:[`Keep your back close to the bench.`,`Keep your chest open and shoulders down.`],mistakes:[`Letting your shoulders roll forward (can cause injury).`,`Flaring your elbows out to the sides.`],breathing:`Inhale as you lower your body. Exhale as you push up.`},{id:`barbell-squat`,muscleId:`legs`,name:`Barbell Squat`,environments:[`gym`],videoUrl:`https://www.youtube.com/embed/rT7DgCr-3pg?autoplay=1&mute=1&loop=1&playlist=rT7DgCr-3pg&controls=0`,sets:`4 sets of 6-8 reps`,steps:[`Rest the barbell securely across your upper back/traps.`,`Step back, place feet shoulder-width apart, and point toes slightly out.`,`Push your hips back and bend your knees to lower your body as if sitting in a chair.`,`Drive through your heels to stand back up.`],posture:[`Keep your chest up and lower back neutral.`,`Ensure your knees track over your toes.`],mistakes:[`Letting your knees cave inward.`,`Rounding your lower back (butt wink) at the bottom.`,`Lifting your heels off the ground.`],breathing:`Deep inhale at the top, hold your breath (brace core) as you lower, and exhale as you push up.`},{id:`leg-press`,muscleId:`legs`,name:`Leg Press Machine`,environments:[`gym`],videoUrl:`https://www.youtube.com/embed/rT7DgCr-3pg?autoplay=1&mute=1&loop=1&playlist=rT7DgCr-3pg&controls=0`,sets:`3 sets of 10-15 reps`,steps:[`Sit in the leg press machine and place your feet shoulder-width apart on the sled.`,`Unlatch the safety and slowly lower the weight until your knees are at 90 degrees.`,`Press the weight back up.`],posture:[`Keep your lower back and glutes pressed firmly against the pad.`,`Grip the handles tightly for stability.`],mistakes:[`Locking out your knees aggressively at the top.`,`Lowering the weight too far so your lower back rounds off the pad.`],breathing:`Inhale as you lower the weight. Exhale as you press it up.`},{id:`bodyweight-lunges`,muscleId:`legs`,name:`Bodyweight Lunges`,environments:[`home`,`gym`],videoUrl:`https://www.youtube.com/embed/vthMCtgVtFw?autoplay=1&mute=1&loop=1&playlist=vthMCtgVtFw&controls=0`,sets:`3 sets of 12-15 reps per leg`,steps:[`Stand tall with your feet together.`,`Take a large step forward with one leg and lower your hips until both knees are bent at a 90-degree angle.`,`Push off your front foot to return to the starting position.`],posture:[`Keep your torso upright and chest up.`,`Ensure your front knee does not collapse inward.`],mistakes:[`Taking too small of a step, putting excessive pressure on the knee.`,`Letting the back knee slam into the ground.`],breathing:`Inhale as you step forward and lower down. Exhale as you push back up.`},{id:`cable-crunch`,muscleId:`core`,name:`Cable Crunch`,environments:[`gym`],videoUrl:`https://www.youtube.com/embed/rT7DgCr-3pg?autoplay=1&mute=1&loop=1&playlist=rT7DgCr-3pg&controls=0`,sets:`3 sets of 15-20 reps`,steps:[`Attach a rope to a high pulley. Kneel below the pulley and grab the rope behind your head.`,`Crunch your torso downward, bringing your elbows towards your thighs.`,`Slowly return to the starting position, maintaining tension on the abs.`],posture:[`Keep your hips stationary; only your torso should bend.`,`Round your upper back to fully contract the abs.`],mistakes:[`Using your arms to pull the weight instead of your abs.`,`Moving your hips back and forth.`],breathing:`Inhale as you extend up. Exhale completely as you crunch down.`},{id:`hanging-leg-raise`,muscleId:`core`,name:`Hanging Leg Raise`,environments:[`gym`],videoUrl:`https://www.youtube.com/embed/rT7DgCr-3pg?autoplay=1&mute=1&loop=1&playlist=rT7DgCr-3pg&controls=0`,sets:`3 sets of 10-15 reps`,steps:[`Hang from a pull-up bar with an overhand grip.`,`Keeping your legs straight (or knees bent for easier version), raise your legs until they are parallel to the floor.`,`Slowly lower them back down.`],posture:[`Engage your lats to prevent swinging.`,`Focus on tilting your pelvis up at the top.`],mistakes:[`Swinging excessively to gain momentum.`,`Dropping the legs too fast on the way down.`],breathing:`Inhale at the bottom. Exhale as you raise your legs.`},{id:`plank`,muscleId:`core`,name:`Plank`,environments:[`home`,`gym`],videoUrl:`https://www.youtube.com/embed/vthMCtgVtFw?autoplay=1&mute=1&loop=1&playlist=vthMCtgVtFw&controls=0`,sets:`3 sets of 45-60 seconds`,steps:[`Place your forearms on the floor, elbows directly underneath your shoulders.`,`Extend your legs back so you are balanced on your toes and forearms.`,`Hold this position, keeping your body perfectly straight.`],posture:[`Squeeze your glutes and brace your core tightly.`,`Keep your neck neutral by looking at the floor slightly ahead of your hands.`],mistakes:[`Letting your hips sag toward the floor.`,`Piking your hips up into the air.`,`Forgetting to breathe.`],breathing:`Breathe normally and continuously throughout the hold.`}],n={environment:`gym`,currentView:`muscleSelection`,selectedMuscleId:null,selectedExerciseId:null,dashboardGraphExId:null,user:JSON.parse(localStorage.getItem(`trainTribe_user`))||null,token:localStorage.getItem(`trainTribe_token`)||null,workoutData:{}};function r(e,t){e&&t?(localStorage.setItem(`trainTribe_user`,JSON.stringify(e)),localStorage.setItem(`trainTribe_token`,t),n.user=e,n.token=t):(localStorage.removeItem(`trainTribe_user`),localStorage.removeItem(`trainTribe_token`),n.user=null,n.token=null,n.workoutData={})}async function i(){if(n.token)try{let e=await fetch(`/api/workouts`,{headers:{Authorization:`Bearer ${n.token}`}});e.ok&&(n.workoutData=await e.json())}catch(e){console.error(`Failed to fetch workouts`,e)}}var a=document.getElementById(`app`);async function o(){n.token&&await i(),l()}function s(e){n.environment=e,n.currentView===`exerciseDetail`&&(t.find(e=>e.id===n.selectedExerciseId).environments.includes(e)||(n.currentView=`exerciseLibrary`,n.selectedExerciseId=null)),l()}function c(e,t={}){n.currentView=e,t.muscleId&&(n.selectedMuscleId=t.muscleId),t.exerciseId&&(n.selectedExerciseId=t.exerciseId),window.scrollTo({top:0,behavior:`smooth`}),l()}function l(){document.body.className=`app-${n.environment}`,a.innerHTML=`
    ${u()}
    <main class="main-content container">
      ${d()}
    </main>
  `,y()}function u(){let e=``;return e=n.user?`
      <div class="user-profile js-open-dashboard" style="cursor: pointer; display: flex; align-items: center; gap: 8px; border: 1px solid rgba(255,255,255,0.1); padding: 4px 12px; clip-path: polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px); background: rgba(255,255,255,0.05); transition: all 0.3s;">
        <span style="font-family: var(--font-heading); font-size: 0.9rem; color: var(--accent-${n.environment}); text-shadow: 0 0 5px var(--accent-${n.environment});">${n.user.username.toUpperCase()}</span>
      </div>
    `:`
      <button class="sci-btn js-open-auth" style="padding: 6px 16px; font-size: 0.8rem;">LOGIN</button>
    `,`
    <nav class="navbar">
      <div class="container" style="display: flex; justify-content: space-between; align-items: center; width: 100%;">
        <div class="navbar-brand js-go-home">TRAIN TRIBE</div>
        <div class="env-toggle-wrapper">
          <div class="toggle-option ${n.environment===`gym`?`active`:``}" data-env="gym">Gym</div>
          <div class="toggle-option ${n.environment===`home`?`active`:``}" data-env="home">Home</div>
        </div>
        <div class="nav-actions">
          ${e}
        </div>
      </div>
    </nav>
  `}function d(){switch(n.currentView){case`muscleSelection`:return h();case`exerciseLibrary`:return g();case`exerciseDetail`:return _();case`dashboard`:return v();case`signIn`:return f();case`register`:return p();case`forgotPassword`:return m();default:return h()}}function f(){return`
    <div class="auth-page animate-fade-in" style="min-height: 70vh; display: flex; align-items: center; justify-content: center;">
      <div class="auth-card" style="background: var(--bg-card); padding: 40px; border: 1px solid rgba(255,255,255,0.1); width: 100%; max-width: 450px; clip-path: polygon(0 0, 100% 0, 100% calc(100% - 30px), calc(100% - 30px) 100%, 0 100%);">
        <h2 class="${n.environment===`gym`?`text-gradient-gym`:`text-gradient-home`}" style="margin-bottom: 10px; font-size: 2rem; text-align: center;">SYSTEM LOGIN</h2>
        <p style="color: var(--text-muted); text-align: center; margin-bottom: 30px; font-size: 0.9rem;">Authenticate to unlock progressive tracking capabilities.</p>
        
        <div id="loginError" style="color: var(--accent-error); font-size: 0.8rem; text-align: center; margin-bottom: 15px;"></div>

        <div style="margin-bottom: 20px;">
          <label style="font-size: 0.8rem; color: var(--text-muted); font-family: var(--font-heading); letter-spacing: 1px;">OPERATIVE ID</label>
          <input type="text" id="authUsername" placeholder="Enter username" class="sci-input" style="margin-top: 5px;">
        </div>
        
        <div style="margin-bottom: 10px;">
          <label style="font-size: 0.8rem; color: var(--text-muted); font-family: var(--font-heading); letter-spacing: 1px;">PASSCODE</label>
          <input type="password" id="authPassword" placeholder="â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢" class="sci-input" style="margin-top: 5px;">
        </div>
        
        <div style="text-align: right; margin-bottom: 25px;">
          <button id="forgotPassBtn" style="background: none; border: none; color: var(--accent-${n.environment}); font-size: 0.8rem; cursor: pointer;">Forgot Passcode?</button>
        </div>
        
        <button id="loginSubmitBtn" class="sci-btn" style="width: 100%; font-size: 1.1rem; padding: 12px; margin-bottom: 15px;">INITIALIZE SESSION</button>
        
        <div style="text-align: center; margin-bottom: 20px;">
          <span style="color: var(--text-muted); font-size: 0.9rem;">No account? </span>
          <button id="goToRegisterBtn" style="background: none; border: none; color: white; text-decoration: underline; cursor: pointer; font-family: var(--font-heading);">Register</button>
        </div>
        
        <button class="js-go-home" style="background: none; border: none; color: var(--text-muted); text-decoration: underline; width: 100%; text-align: center; cursor: pointer;">Return to Database</button>
      </div>
    </div>
  `}function p(){let e=`
    <option value="">-- Select a Question --</option>
    <option value="What was the name of your first gym?">What was the name of your first gym?</option>
    <option value="What is your favorite muscle group?">What is your favorite muscle group?</option>
    <option value="Who is your fitness idol?">Who is your fitness idol?</option>
    <option value="What is your ultimate lifting goal?">What is your ultimate lifting goal?</option>
    <option value="What year did you start training?">What year did you start training?</option>
  `;return`
    <div class="auth-page animate-fade-in" style="min-height: 70vh; display: flex; align-items: center; justify-content: center; padding: 40px 0;">
      <div class="auth-card" style="background: var(--bg-card); padding: 40px; border: 1px solid rgba(255,255,255,0.1); width: 100%; max-width: 480px; clip-path: polygon(0 0, 100% 0, 100% calc(100% - 30px), calc(100% - 30px) 100%, 0 100%);">
        <h2 class="${n.environment===`gym`?`text-gradient-gym`:`text-gradient-home`}" style="margin-bottom: 10px; font-size: 1.5rem; text-align: center;">NEW OPERATIVE REGISTRATION</h2>
        <p style="color: var(--text-muted); text-align: center; margin-bottom: 20px; font-size: 0.8rem;">Create an account to securely sync your progress.</p>
        
        <div id="registerError" style="color: var(--accent-error); font-size: 0.8rem; text-align: center; margin-bottom: 15px;"></div>

        <div style="margin-bottom: 15px;">
          <label style="font-size: 0.8rem; color: var(--text-muted); font-family: var(--font-heading);">OPERATIVE ID (USERNAME)</label>
          <input type="text" id="regUsername" placeholder="Choose a unique name" class="sci-input" style="margin-top: 5px; padding: 8px;">
        </div>
        
        <div style="margin-bottom: 20px;">
          <label style="font-size: 0.8rem; color: var(--text-muted); font-family: var(--font-heading);">PASSCODE</label>
          <input type="password" id="regPassword" placeholder="Create a password" class="sci-input" style="margin-top: 5px; padding: 8px;">
        </div>
        
        <div style="margin-bottom: 15px; border-top: 1px dashed rgba(255,255,255,0.1); padding-top: 15px;">
          <label style="font-size: 0.8rem; color: var(--text-muted); font-family: var(--font-heading);">SECURITY QUESTION 1</label>
          <select id="regQuestion1" class="sci-select sci-input" style="margin-top: 5px; padding: 8px; font-size: 0.8rem;">
            ${e}
          </select>
          <input type="text" id="regAnswer1" placeholder="Your secret answer 1" class="sci-input" style="margin-top: 5px; padding: 8px;">
        </div>
        
        <div style="margin-bottom: 25px;">
          <label style="font-size: 0.8rem; color: var(--text-muted); font-family: var(--font-heading);">SECURITY QUESTION 2</label>
          <select id="regQuestion2" class="sci-select sci-input" style="margin-top: 5px; padding: 8px; font-size: 0.8rem;">
            ${e}
          </select>
          <input type="text" id="regAnswer2" placeholder="Your secret answer 2" class="sci-input" style="margin-top: 5px; padding: 8px;">
        </div>
        
        <button id="registerSubmitBtn" class="sci-btn" style="width: 100%; font-size: 1rem; padding: 10px; margin-bottom: 15px;">REGISTER & INITIALIZE</button>
        
        <div style="text-align: center;">
          <span style="color: var(--text-muted); font-size: 0.9rem;">Already registered? </span>
          <button id="goToLoginBtn" style="background: none; border: none; color: white; text-decoration: underline; cursor: pointer; font-family: var(--font-heading);">Sign In</button>
        </div>
      </div>
    </div>
  `}function m(){return`
    <div class="auth-page animate-fade-in" style="min-height: 70vh; display: flex; align-items: center; justify-content: center; padding: 40px 0;">
      <div class="auth-card" style="background: var(--bg-card); padding: 40px; border: 1px solid rgba(255,255,255,0.1); width: 100%; max-width: 480px; clip-path: polygon(0 0, 100% 0, 100% calc(100% - 30px), calc(100% - 30px) 100%, 0 100%);">
        <h2 class="${n.environment===`gym`?`text-gradient-gym`:`text-gradient-home`}" style="margin-bottom: 10px; font-size: 1.5rem; text-align: center;">SYSTEM RECOVERY</h2>
        <p style="color: var(--text-muted); text-align: center; margin-bottom: 20px; font-size: 0.8rem;">Answer your security questions to reset your passcode.</p>
        
        <div id="recoveryError" style="color: var(--accent-error); font-size: 0.8rem; text-align: center; margin-bottom: 15px;"></div>

        <!-- Step 1: Identify User -->
        <div id="recoveryStep1">
          <div style="margin-bottom: 20px;">
            <label style="font-size: 0.8rem; color: var(--text-muted); font-family: var(--font-heading);">OPERATIVE ID</label>
            <input type="text" id="recUsername" placeholder="Enter your username" class="sci-input" style="margin-top: 5px; padding: 8px;">
          </div>
          <button id="fetchQuestionBtn" class="sci-btn" style="width: 100%; padding: 10px; margin-bottom: 15px;">RETRIEVE SECURITY QUESTIONS</button>
        </div>

        <!-- Step 2: Answer & Reset (Hidden initially) -->
        <div id="recoveryStep2" class="hidden">
          <div style="margin-bottom: 15px;">
            <p id="displayQuestion1" style="font-weight: bold; margin-bottom: 5px; color: var(--accent-${n.environment}); font-size: 0.9rem;"></p>
            <input type="text" id="recAnswer1" placeholder="Answer 1" class="sci-input" style="padding: 8px;">
          </div>
          
          <div style="margin-bottom: 20px;">
            <p id="displayQuestion2" style="font-weight: bold; margin-bottom: 5px; color: var(--accent-${n.environment}); font-size: 0.9rem;"></p>
            <input type="text" id="recAnswer2" placeholder="Answer 2" class="sci-input" style="padding: 8px;">
          </div>
          
          <div style="margin-bottom: 25px; border-top: 1px dashed rgba(255,255,255,0.1); padding-top: 15px;">
            <label style="font-size: 0.8rem; color: var(--text-muted); font-family: var(--font-heading);">NEW PASSCODE</label>
            <input type="password" id="recNewPassword" placeholder="â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢" class="sci-input" style="margin-top: 5px; padding: 8px;">
          </div>

          <button id="resetPasswordBtn" class="sci-btn" style="width: 100%; padding: 10px; margin-bottom: 15px;">RESET PASSCODE</button>
        </div>
        
        <div style="text-align: center; margin-top: 10px;">
          <button id="goToLoginBtn2" style="background: none; border: none; color: var(--text-muted); text-decoration: underline; cursor: pointer; font-family: var(--font-heading);">Back to Login</button>
        </div>
      </div>
    </div>
  `}function h(){return`
    <div class="view-header animate-fade-in">
      <h1 class="${n.environment===`gym`?`text-gradient-gym`:`text-gradient-home`}">Select Target Muscle</h1>
      <p>Click on the body part you want to train at the ${n.environment.charAt(0).toUpperCase()+n.environment.slice(1)}</p>
    </div>
    <div class="hud-display animate-fade-in">
      <span id="hudText">> SYSTEM_IDLE...</span><span class="typewriter"></span>
    </div>
    <div class="body-map-container animate-fade-in">
      <svg viewBox="0 0 500 380" width="100%" height="100%" style="max-width: 600px; display: block; margin: 0 auto; overflow: visible;">
        <!-- FRONT FIGURE -->
        <g class="figure-front">
          <text x="150" y="10" fill="var(--text-muted)" font-family="var(--font-heading)" font-size="16" text-anchor="middle" letter-spacing="3">FRONT</text>
          
          <circle cx="150" cy="40" r="18" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.2)" stroke-width="1"/>
          <rect x="142" y="60" width="16" height="15" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.2)" stroke-width="1"/>
          
          <circle cx="105" cy="85" r="16" class="muscle-path" data-id="shoulders"><title>Shoulders</title></circle>
          <circle cx="195" cy="85" r="16" class="muscle-path" data-id="shoulders"><title>Shoulders</title></circle>
          
          <path d="M 115 75 L 185 75 L 175 120 L 150 130 L 125 120 Z" class="muscle-path" data-id="chest"><title>Chest</title></path>
          
          <path d="M 127 125 L 150 135 L 173 125 L 165 180 L 135 180 Z" class="muscle-path" data-id="core"><title>Core & Abs</title></path>
          
          <rect x="80" y="100" width="16" height="35" rx="8" transform="rotate(15 88 117)" class="muscle-path" data-id="biceps"><title>Biceps</title></rect>
          <rect x="204" y="100" width="16" height="35" rx="8" transform="rotate(-15 212 117)" class="muscle-path" data-id="biceps"><title>Biceps</title></rect>
          
          <rect x="70" y="140" width="12" height="40" rx="6" transform="rotate(10 76 160)" class="muscle-path" data-id="biceps"><title>Forearms</title></rect>
          <rect x="218" y="140" width="12" height="40" rx="6" transform="rotate(-10 224 160)" class="muscle-path" data-id="biceps"><title>Forearms</title></rect>
          
          <path d="M 130 185 L 170 185 L 160 210 L 150 220 L 140 210 Z" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.2)" stroke-width="1"/>
          
          <rect x="120" y="205" width="22" height="65" rx="11" transform="rotate(5 131 237)" class="muscle-path" data-id="legs"><title>Legs (Quads)</title></rect>
          <rect x="158" y="205" width="22" height="65" rx="11" transform="rotate(-5 169 237)" class="muscle-path" data-id="legs"><title>Legs (Quads)</title></rect>
          
          <rect x="115" y="275" width="18" height="55" rx="9" class="muscle-path" data-id="legs"><title>Calves</title></rect>
          <rect x="167" y="275" width="18" height="55" rx="9" class="muscle-path" data-id="legs"><title>Calves</title></rect>
        </g>
        
        <!-- BACK FIGURE -->
        <g class="figure-back">
          <text x="350" y="10" fill="var(--text-muted)" font-family="var(--font-heading)" font-size="16" text-anchor="middle" letter-spacing="3">BACK</text>
          
          <circle cx="350" cy="40" r="18" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.2)" stroke-width="1"/>
          <rect x="342" y="60" width="16" height="15" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.2)" stroke-width="1"/>
          
          <circle cx="305" cy="85" r="16" class="muscle-path" data-id="shoulders"><title>Shoulders</title></circle>
          <circle cx="395" cy="85" r="16" class="muscle-path" data-id="shoulders"><title>Shoulders</title></circle>
          
          <path d="M 315 75 L 385 75 L 365 150 L 335 150 Z" class="muscle-path" data-id="back"><title>Back</title></path>
          
          <rect x="280" y="100" width="16" height="35" rx="8" transform="rotate(15 288 117)" class="muscle-path" data-id="triceps"><title>Triceps</title></rect>
          <rect x="404" y="100" width="16" height="35" rx="8" transform="rotate(-15 412 117)" class="muscle-path" data-id="triceps"><title>Triceps</title></rect>
          
          <rect x="270" y="140" width="12" height="40" rx="6" transform="rotate(10 276 160)" class="muscle-path" data-id="biceps"><title>Forearms</title></rect>
          <rect x="418" y="140" width="12" height="40" rx="6" transform="rotate(-10 424 160)" class="muscle-path" data-id="biceps"><title>Forearms</title></rect>
          
          <path d="M 325 155 L 375 155 L 385 195 L 350 205 L 315 195 Z" class="muscle-path" data-id="legs"><title>Glutes</title></path>
          
          <rect x="320" y="195" width="22" height="65" rx="11" transform="rotate(5 331 227)" class="muscle-path" data-id="legs"><title>Hamstrings</title></rect>
          <rect x="358" y="195" width="22" height="65" rx="11" transform="rotate(-5 369 227)" class="muscle-path" data-id="legs"><title>Hamstrings</title></rect>
          
          <rect x="315" y="265" width="18" height="55" rx="9" class="muscle-path" data-id="legs"><title>Calves</title></rect>
          <rect x="367" y="265" width="18" height="55" rx="9" class="muscle-path" data-id="legs"><title>Calves</title></rect>
        </g>
      </svg>
    </div>
  `}function g(){let r=e.find(e=>e.id===n.selectedMuscleId),i=t.filter(e=>e.muscleId===n.selectedMuscleId&&e.environments.includes(n.environment)),a=`
    <button class="back-btn js-back-to-muscles">← Back to Muscles</button>
    <div class="view-header animate-fade-in">
      <h1 class="${n.environment===`gym`?`text-gradient-gym`:`text-gradient-home`}">${r.name} Exercises</h1>
      <p>${i.length} exercises available for ${n.environment} training</p>
    </div>
  `;return i.length===0?`
      ${a}
      <div class="card animate-fade-in" style="text-align: center; padding: 40px;">
        <h3>No exercises found.</h3>
        <p>We are still adding content for this category.</p>
      </div>
    `:`
    ${a}
    <div class="cards-grid">
      ${i.map((e,t)=>`
    <div class="card exercise-card animate-fade-in" style="animation-delay: ${t*.05}s; padding: 0; overflow: hidden; display: flex; flex-direction: column;" data-id="${e.id}">
      <div class="card-video-container" style="width: 100%; height: 180px; background: #000; position: relative;">
        <iframe src="${e.videoUrl}" allow="autoplay; encrypted-media" style="width: 100%; height: 100%; object-fit: cover; opacity: 0.8; transition: opacity 0.3s; pointer-events: none; border: none;"></iframe>
      </div>
      <div style="padding: 24px; flex: 1; display: flex; flex-direction: column; justify-content: space-between;">
        <div>
          <h3 style="margin-bottom: 8px;">${e.name}</h3>
          <p style="color: var(--accent-${n.environment}); font-weight: 600; font-size: 0.9rem; margin-bottom: 12px;">${e.sets}</p>
        </div>
        <p style="font-size: 0.9rem;">View perfect form & posture ←’</p>
      </div>
    </div>
  `).join(``)}
    </div>
  `}function _(){let r=t.find(e=>e.id===n.selectedExerciseId),i=``;if(!n.user)i=`
      <div class="tracking-locked animate-fade-in" style="margin-top: 20px; padding: 30px; background: rgba(255,255,255,0.02); border: 1px dashed rgba(255,255,255,0.2); text-align: center;">
        <h3 style="margin-bottom: 10px; font-size: 1.2rem;">TRACKING LOCKED</h3>
        <p style="color: var(--text-muted); margin-bottom: 20px;">You must sign in to log sets and view your historical performance data.</p>
        <button class="sci-btn js-open-auth">SIGN IN TO UNLOCK</button>
      </div>
    `;else{let e=n.workoutData[r.id]||[],t=(function(){var e=new Date;return e.getFullYear()+`-`+String(e.getMonth()+1).padStart(2,`0`)+`-`+String(e.getDate()).padStart(2,`0`)})(),a=new Date().toDateString(),o=e.filter(e=>new Date(e.date).toDateString()===a),s=`<div id="todaySetsList" style="margin-bottom: 15px;">`;if(o.length>0)o.forEach((e,t)=>{s+=`<div class="session-log-item" data-id="${e.id}" style="display:flex;justify-content:space-between;align-items:center;padding:8px 12px;background:rgba(255,255,255,0.02);border-left:2px solid var(--accent-${n.environment});margin-bottom:8px;"><span style="color:var(--text-muted);font-size:0.85rem;min-width:40px;">SET ${t+1}</span><span style="font-weight:bold;color:var(--accent-${n.environment});flex:1;text-align:center;">${e.weight}${e.unit} x ${e.reps} REPS</span><button class="delete-log-btn" data-id="${e.id}" style="background:none;border:none;color:var(--accent-error);cursor:pointer;font-size:1rem;padding:0 4px;opacity:0.7;" title="Delete log">&#x2715;</button></div>`});else{let t=`<p id="noDataMsg" style="color:var(--text-muted);font-size:0.85rem;margin-bottom:10px;">No sets logged for today yet.</p>`;if(e.length>0){let n=[...e].sort((e,t)=>new Date(t.date)-new Date(e.date))[0];t=`<div id="noDataMsg" style="background:rgba(255,255,255,0.05);padding:8px 12px;margin-bottom:10px;display:flex;justify-content:space-between;border-left:2px solid rgba(255,255,255,0.2);"><span style="font-family:var(--font-heading);font-size:0.8rem;color:var(--text-muted);">LAST SESSION (${new Date(n.date).toLocaleDateString(`en-GB`,{day:`2-digit`,month:`short`,year:`2-digit`})}):</span><span style="font-weight:bold;color:var(--text-muted);">${n.weight}${n.unit} x ${n.reps}</span></div>`}s+=t}s+=`</div>`;let c=o.length+1;i=`
      <div class="tracking-active animate-fade-in" style="margin-top:20px;padding:25px;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.05);">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:15px;border-bottom:1px solid rgba(255,255,255,0.1);padding-bottom:10px;">
          <h3 style="font-size:1.1rem;letter-spacing:2px;margin:0;">SESSION LOG</h3>
          <div style="display:flex;align-items:center;gap:8px;">
            <label style="font-size:0.7rem;color:var(--text-muted);font-family:var(--font-heading);letter-spacing:1px;">DATE</label>
            <input type="date" id="logDate" value="${t}" max="${t}"
              style="background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.2);color:white;padding:4px 8px;font-family:var(--font-heading);font-size:0.75rem;outline:none;cursor:pointer;color-scheme:dark;">
          </div>
        </div>

        ${s}

        <div style="display:flex;gap:10px;align-items:flex-end;margin-top:10px;">
          <div style="flex:0 0 50px;">
            <label style="font-size:0.7rem;color:var(--text-muted);">SET</label>
            <input type="number" id="logSetNum" value="${c}" disabled class="sci-input" style="width:100%;text-align:center;opacity:0.5;">
          </div>
          <div style="flex:1;display:flex;flex-direction:column;">
            <label style="font-size:0.7rem;color:var(--text-muted);">WEIGHT</label>
            <div style="display:flex;">
              <input type="number" id="logWeight" placeholder="0" class="sci-input" style="width:100%;border-right:none;">
              <select id="logUnit" class="sci-select" style="background:rgba(255,255,255,0.1);border:1px solid rgba(255,255,255,0.2);color:white;padding:0 10px;outline:none;font-family:var(--font-heading);"><option value="kg">KG</option><option value="lbs">LBS</option></select>
            </div>
          </div>
          <div style="flex:0 0 70px;">
            <label style="font-size:0.7rem;color:var(--text-muted);">REPS</label>
            <input type="number" id="logReps" placeholder="0" class="sci-input" style="width:100%;text-align:center;">
          </div>
        </div>
        <button id="submitLog" class="sci-btn" data-ex="${r.id}" style="width:100%;margin-top:15px;background:rgba(255,255,255,0.1);">LOG SET</button>
      </div>
    `}return`
    <button class="back-btn js-back-to-library">← Back to ${e.find(e=>e.id===r.muscleId).name} Exercises</button>
    <div class="clinic-layout animate-fade-in">
      <div class="clinic-media">
        <div class="clinic-video-wrapper" style="width:100%; aspect-ratio: 16/9; border-radius: 16px; overflow: hidden; border: 2px solid rgba(255,255,255,0.1);">
          <iframe src="${r.videoUrl}" allow="autoplay; encrypted-media" allowfullscreen style="width: 100%; height: 100%; border: none;"></iframe>
        </div>
        ${i}
      </div>
      
      <div class="clinic-content">
        <h2 class="${n.environment===`gym`?`text-gradient-gym`:`text-gradient-home`}">${r.name}</h2>
        
        <div class="info-section" style="padding: 16px; background: rgba(255,255,255,0.05); border-left: 4px solid var(--accent-${n.environment});">
          <strong style="font-size: 1.1rem; color: var(--accent-${n.environment});">Recommended Sets & Reps:</strong>
          <p style="margin-top: 8px; font-weight: bold; font-size: 1.2rem;">${r.sets}</p>
        </div>
        
        <div class="info-section">
          <h3>Execution Steps</h3>
          <ol class="info-list">
            ${r.steps.map(e=>`<li>${e}</li>`).join(``)}
          </ol>
        </div>
        
        <div class="info-section posture">
          <h3>Perfect Posture Checklist</h3>
          <ul class="info-list">
            ${r.posture.map(e=>`<li>${e}</li>`).join(``)}
          </ul>
        </div>
        
        <div class="info-section mistakes">
          <h3>Common Mistakes (What NOT to do)</h3>
          <ul class="info-list mistakes-list">
            ${r.mistakes.map(e=>`<li>${e}</li>`).join(``)}
          </ul>
        </div>
        
        <div class="info-section">
          <h3>Breathing Cue</h3>
          <p>${r.breathing}</p>
        </div>
      </div>
    </div>
  `}function v(){if(!n.user)return``;let e=Object.keys(n.workoutData).filter(e=>n.workoutData[e]?.length>0),r=e[0]||`bench-press`,i=n.dashboardGraphExId||r,a=(n.workoutData[i]||[]).slice().sort((e,t)=>new Date(e.date)-new Date(t.date)),o;if(a.length===0)o=`<p style="color: var(--text-muted); padding: 40px; text-align: center;">No data logged yet. Start logging sets to see your growth chart!</p>`;else{let e={};a.forEach(t=>{let n=new Date(t.date).toLocaleDateString(`en-GB`,{day:`2-digit`,month:`short`}),r=parseFloat(t.weight);(!e[n]||r>e[n].weight)&&(e[n]={weight:r,unit:t.unit,reps:t.reps})});let t=Object.entries(e),r=t.map(([,e])=>e.weight),i=Math.min(...r),s=Math.max(...r),c=s-i||1,l=t.map(([,e],n)=>({x:42+(t.length===1?520/2:n/(t.length-1)*520),y:170-(e.weight-i)/c*160,weight:e.weight,unit:e.unit})),u=l.map(e=>`${e.x},${e.y}`).join(` `),d=[i,(i+s)/2,s].map((e,t)=>{let n=170-(e-i)/c*160;return`<text x="36" y="${n+4}" text-anchor="end" fill="rgba(255,255,255,0.4)" font-size="9" font-family="monospace">${Math.round(e)}</text>
              <line x1="42" y1="${n}" x2="562" y2="${n}" stroke="rgba(255,255,255,0.05)" stroke-dasharray="3,3"/>`}).join(``),f=Math.max(1,Math.ceil(t.length/6)),p=t.filter((e,n)=>n%f===0||n===t.length-1).map(([e],n)=>{let r=t.findIndex(([t])=>t===e);return`<text x="${42+(t.length===1?520/2:r/(t.length-1)*520)}" y="194" text-anchor="middle" fill="rgba(255,255,255,0.4)" font-size="8" font-family="monospace">${e}</text>`}).join(``),m=l.map(e=>`<circle cx="${e.x}" cy="${e.y}" r="4" fill="var(--accent-${n.environment})" stroke="#0f0f11" stroke-width="2" style="filter: drop-shadow(0 0 4px var(--accent-${n.environment}));">
        <title>${e.weight}${e.unit}</title>
       </circle>`).join(``);o=`
      <svg viewBox="0 0 562 198" width="100%" style="overflow: visible; margin-top: 15px;">
        <!-- Grid & Y labels -->
        ${d}
        <!-- Area fill -->
        <polygon points="${`${l[0].x},170 ${u} ${l[l.length-1].x},170`}" fill="url(#graphGradient)" opacity="0.2"/>
        <!-- Gradient def -->
        <defs>
          <linearGradient id="graphGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="var(--accent-${n.environment})" stop-opacity="0.6"/>
            <stop offset="100%" stop-color="var(--accent-${n.environment})" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <!-- Line -->
        <polyline fill="none" stroke="var(--accent-${n.environment})" stroke-width="2.5"
          points="${u}"
          style="filter: drop-shadow(0 0 6px var(--accent-${n.environment}));"/>
        <!-- Dots -->
        ${m}
        <!-- X labels -->
        ${p}
        <!-- Axes -->
        <line x1="42" y1="10" x2="42" y2="170" stroke="rgba(255,255,255,0.2)" stroke-width="1"/>
        <line x1="42" y1="170" x2="562" y2="170" stroke="rgba(255,255,255,0.2)" stroke-width="1"/>
      </svg>
      <p style="color: var(--text-muted); font-size: 0.75rem; text-align: right; margin-top: 4px;">Max weight per session Â· ${t.length} session${t.length>1?`s`:``} tracked</p>
    `}let s=e.length>0?`
    <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 5px;">
      <h3 style="letter-spacing: 2px; margin: 0; white-space: nowrap;">PROGRESS GRAPH</h3>
      <select id="graphExerciseSelect" style="background: #1c1c1f; border: 1px solid rgba(255,255,255,0.25); color: #ffffff; padding: 5px 10px; font-family: var(--font-heading); font-size: 0.75rem; outline: none; cursor: pointer; flex: 1; border-radius: 2px;">
        ${e.map(e=>{let n=t.find(t=>t.id===e);return`<option value="${e}" ${e===i?`selected`:``} style="background:#1c1c1f;color:#ffffff;">${n?n.name:e}</option>`}).join(``)}
      </select>
    </div>
  `:`<h3 style="letter-spacing: 2px; margin-bottom: 5px;">PROGRESS GRAPH</h3>`,c=``,l=[];Object.keys(n.workoutData).forEach(e=>{n.workoutData[e].forEach(t=>{l.push({...t,exId:e})})}),l.sort((e,t)=>new Date(t.date)-new Date(e.date));let u=l.slice(0,8);return c=u.length>0?u.map(e=>{let r=t.find(t=>t.id===e.exId)?.name||`Unknown`,i=new Date(e.date).toLocaleDateString(`en-GB`,{day:`2-digit`,month:`short`,year:`2-digit`}),a=new Date(e.date).toLocaleTimeString(`en-GB`,{hour:`2-digit`,minute:`2-digit`});return`<div style="display: flex; justify-content: space-between; align-items: center; padding: 12px; border-bottom: 1px solid rgba(255,255,255,0.05);">
        <span style="font-weight: bold; font-size: 0.9rem;">${r}</span>
        <span style="color: var(--accent-${n.environment}); font-family: var(--font-heading); font-size: 0.9rem;">${e.weight}${e.unit} Ã— ${e.reps} reps</span>
        <span style="color: var(--text-muted); font-size: 0.75rem;">${i} ${a}</span>
      </div>`}).join(``):`<p style="color: var(--text-muted); padding: 20px; text-align: center;">No activity logged yet.</p>`,`
    <button class="back-btn js-go-home">← ABORT TO HOME</button>
    <div class="dashboard-layout animate-fade-in" style="max-width: 860px; margin: 0 auto;">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 40px; padding-bottom: 20px; border-bottom: 1px solid rgba(255,255,255,0.1);">
        <h1 class="${n.environment===`gym`?`text-gradient-gym`:`text-gradient-home`}" style="font-size: 1.8rem; margin: 0;">OPERATIVE_ID: ${n.user.username.toUpperCase()}</h1>
        <button id="logoutBtn" class="sci-btn" style="background: transparent; border-color: var(--accent-error); color: var(--accent-error); font-size: 0.8rem; padding: 6px 12px;">TERMINATE SESSION</button>
      </div>

      <div style="background: rgba(255,255,255,0.02); padding: 30px; margin-bottom: 30px; border: 1px solid rgba(255,255,255,0.05); clip-path: polygon(0 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%);">
        ${s}
        ${o}
      </div>
        
      <div style="background: rgba(255,255,255,0.02); padding: 30px; border: 1px solid rgba(255,255,255,0.05); clip-path: polygon(0 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%);">
        <h3 style="letter-spacing: 2px; margin-bottom: 15px;">RECENT ACTIVITY LOG</h3>
        ${c}
      </div>
    </div>
  `}function y(){document.querySelectorAll(`.toggle-option`).forEach(e=>{e.addEventListener(`click`,e=>{let t=e.target.dataset.env;t!==n.environment&&s(t)})}),document.querySelectorAll(`.js-go-home`).forEach(e=>{e.addEventListener(`click`,()=>c(`muscleSelection`))}),document.querySelectorAll(`.js-back-to-muscles`).forEach(e=>{e.addEventListener(`click`,()=>c(`muscleSelection`))}),document.querySelectorAll(`.js-back-to-library`).forEach(e=>{e.addEventListener(`click`,()=>c(`exerciseLibrary`))}),document.querySelectorAll(`.js-open-dashboard`).forEach(e=>{e.addEventListener(`click`,()=>c(`dashboard`))}),document.querySelectorAll(`.js-open-auth`).forEach(e=>{e.addEventListener(`click`,()=>c(`signIn`))});let e=document.getElementById(`goToRegisterBtn`);e&&e.addEventListener(`click`,()=>c(`register`));let t=document.getElementById(`goToLoginBtn`);t&&t.addEventListener(`click`,()=>c(`signIn`));let a=document.getElementById(`goToLoginBtn2`);a&&a.addEventListener(`click`,()=>c(`signIn`));let o=document.getElementById(`forgotPassBtn`);o&&o.addEventListener(`click`,()=>c(`forgotPassword`));let l=document.getElementById(`loginSubmitBtn`);l&&l.addEventListener(`click`,async()=>{let e=document.getElementById(`authUsername`).value.trim(),t=document.getElementById(`authPassword`).value,n=document.getElementById(`loginError`);if(!e||!t)return n.textContent=`Please enter both username and password.`;try{let a=await fetch(`/api/auth/login`,{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify({username:e,password:t})}),o=await a.json();a.ok?(r(o.user,o.token),await i(),c(`dashboard`)):n.textContent=o.error}catch{n.textContent=`Cannot connect to server.`}});let u=document.getElementById(`registerSubmitBtn`);u&&u.addEventListener(`click`,async()=>{let e=document.getElementById(`regUsername`).value.trim(),t=document.getElementById(`regPassword`).value,n=document.getElementById(`regQuestion1`).value,i=document.getElementById(`regAnswer1`).value,a=document.getElementById(`regQuestion2`).value,o=document.getElementById(`regAnswer2`).value,s=document.getElementById(`registerError`);if(!e||!t||!n||!i||!a||!o)return s.textContent=`All fields are required.`;try{let l=await fetch(`/api/auth/register`,{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify({username:e,password:t,q1:n,a1:i,q2:a,a2:o})}),u=await l.json();if(!l.ok)s.textContent=u.error;else{let n=await(await fetch(`/api/auth/login`,{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify({username:e,password:t})})).json();r(n.user,n.token),c(`dashboard`)}}catch{s.textContent=`Cannot connect to server.`}});let f=document.getElementById(`fetchQuestionBtn`);f&&f.addEventListener(`click`,async()=>{let e=document.getElementById(`recUsername`).value.trim(),t=document.getElementById(`recoveryError`);if(!e)return t.textContent=`Enter a username first.`;try{let n=await fetch(`/api/auth/get-security-questions`,{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify({username:e})}),r=await n.json();n.ok?(t.textContent=``,document.getElementById(`recoveryStep1`).classList.add(`hidden`),document.getElementById(`recoveryStep2`).classList.remove(`hidden`),r.questions.length>=2?(document.getElementById(`displayQuestion1`).textContent=r.questions[0],document.getElementById(`displayQuestion2`).textContent=r.questions[1]):(document.getElementById(`displayQuestion1`).textContent=r.questions[0],document.getElementById(`displayQuestion2`).parentElement.style.display=`none`)):t.textContent=r.error}catch{t.textContent=`Cannot connect to server.`}});let p=document.getElementById(`resetPasswordBtn`);p&&p.addEventListener(`click`,async()=>{let e=document.getElementById(`recUsername`).value.trim(),t=(document.getElementById(`recAnswer1`).value||``).trim(),n=(document.getElementById(`recAnswer2`).value||``).trim(),r=document.getElementById(`recNewPassword`).value,i=document.getElementById(`recoveryError`);if(!t||!n||!r)return i.textContent=`Please fill out all fields.`;if(!e)return i.textContent=`Session expired. Please go back and enter your username again.`;try{let a=await fetch(`/api/auth/reset-password`,{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify({username:e,a1:t,a2:n,newPassword:r})}),o=await a.json();a.ok?(i.style.color=`var(--accent-gym)`,i.textContent=`Passcode reset! Redirecting to login...`,setTimeout(()=>c(`signIn`),2e3)):i.textContent=o.error}catch{i.textContent=`Cannot connect to server.`}});let m=document.querySelectorAll(`.muscle-path`),h=document.getElementById(`hudText`),g;m.forEach(e=>{e.addEventListener(`click`,e=>{let t=e.currentTarget.dataset.id;t&&c(`exerciseLibrary`,{muscleId:t})}),e.addEventListener(`mouseenter`,e=>{if(!h)return;clearInterval(g);let t=`> SCANNING: [ ${(e.currentTarget.querySelector(`title`)?.textContent||`UNKNOWN_REGION`).toUpperCase()} ]`,n=0;h.textContent=``,g=setInterval(()=>{h.textContent+=t.charAt(n),n++,n>=t.length&&clearInterval(g)},30)}),e.addEventListener(`mouseleave`,()=>{h&&(clearInterval(g),h.textContent=`> SYSTEM_IDLE...`)})}),document.querySelectorAll(`.exercise-card`).forEach(e=>{e.addEventListener(`click`,e=>{let t=e.currentTarget.dataset.id;c(`exerciseDetail`,{exerciseId:t})})});let _=document.getElementById(`submitLog`);if(_){let e=_.dataset.ex,t=document.getElementById(`logDate`),r=document.getElementById(`todaySetsList`),i=document.getElementById(`logSetNum`);function a(t){let a=n.workoutData[e]||[],o=new Date(t+`T12:00:00`).toDateString(),s=a.filter(e=>new Date(e.date).toDateString()===o);r.innerHTML=``,s.length>0?s.forEach((e,t)=>{r.insertAdjacentHTML(`beforeend`,`<div class="session-log-item" data-id="${e.id}" style="display:flex;justify-content:space-between;align-items:center;padding:8px 12px;background:rgba(255,255,255,0.02);border-left:2px solid var(--accent-${n.environment});margin-bottom:8px;"><span style="color:var(--text-muted);font-size:0.85rem;min-width:40px;">SET ${t+1}</span><span style="font-weight:bold;color:var(--accent-${n.environment});flex:1;text-align:center;">${e.weight}${e.unit} x ${e.reps} REPS</span><button class="delete-log-btn" data-id="${e.id}" style="background:none;border:none;color:var(--accent-error);cursor:pointer;font-size:1rem;padding:0 4px;opacity:0.7;" title="Delete log">&#x2715;</button></div>`)}):r.insertAdjacentHTML(`beforeend`,`<p id="noDataMsg" style="color:var(--text-muted);font-size:0.85rem;margin-bottom:10px;">No sets logged for this date yet.</p>`),i&&(i.value=s.length+1)}t&&t.addEventListener(`change`,e=>a(e.target.value)),_.addEventListener(`click`,async()=>{let e=document.getElementById(`logWeight`),t=document.getElementById(`logReps`),r=document.getElementById(`logUnit`),i=document.getElementById(`logSetNum`),a=document.getElementById(`logDate`),o=e.value,s=t.value,c=r.value,l=_.dataset.ex,u=a?a.value:(function(){var e=new Date;return e.getFullYear()+`-`+String(e.getMonth()+1).padStart(2,`0`)+`-`+String(e.getDate()).padStart(2,`0`)})(),d=new Date(u+`T12:00:00`).toISOString();if(!o||!s){alert(`ERROR: Input required parameters (Weight and Reps).`);return}try{let e=await fetch(`/api/workouts/log`,{method:`POST`,headers:{"Content-Type":`application/json`,Authorization:`Bearer ${n.token}`},body:JSON.stringify({exId:l,weight:o,reps:s,unit:c,date:d})});if(e.ok){let r=await e.json();n.workoutData[l]||(n.workoutData[l]=[]),n.workoutData[l].push(r);let a=document.getElementById(`todaySetsList`),u=document.getElementById(`noDataMsg`);u&&u.remove();let d=parseInt(i.value);a.insertAdjacentHTML(`beforeend`,`<div class="session-log-item animate-fade-in" data-id="${r.id}" style="display:flex;justify-content:space-between;align-items:center;padding:8px 12px;background:rgba(255,255,255,0.05);border-left:2px solid var(--accent-${n.environment});margin-bottom:8px;"><span style="color:var(--text-muted);font-size:0.85rem;min-width:40px;">SET ${d}</span><span style="font-weight:bold;color:var(--accent-${n.environment});flex:1;text-align:center;">${o}${c} x ${s} REPS</span><button class="delete-log-btn" data-id="${r.id}" style="background:none;border:none;color:var(--accent-error);cursor:pointer;font-size:1rem;padding:0 4px;opacity:0.7;" title="Delete log">&#x2715;</button></div>`),i.value=d+1,t.value=``;let f=_.textContent;_.textContent=`LOGGED!`,_.style.background=`var(--accent-${n.environment})`,_.style.color=`black`,setTimeout(()=>{_.textContent=f,_.style.background=`rgba(255,255,255,0.1)`,_.style.color=`white`},1e3)}else alert(`Server error logging set.`)}catch{alert(`Network error connecting to backend.`)}})}let v=document.getElementById(`todaySetsList`);v&&v.addEventListener(`click`,async e=>{let t=e.target.closest(`.delete-log-btn`);if(!t)return;let r=t.dataset.id;if(r)try{if((await fetch(`/api/workouts/${r}`,{method:`DELETE`,headers:{Authorization:`Bearer ${n.token}`}})).ok){Object.keys(n.workoutData).forEach(e=>{n.workoutData[e]=n.workoutData[e].filter(e=>e.id!==r)});let e=t.closest(`.session-log-item`);e&&(e.style.transition=`opacity 0.3s`,e.style.opacity=`0`,setTimeout(()=>{e.remove();let t=v.querySelectorAll(`.session-log-item`);t.forEach((e,t)=>{let n=e.querySelector(`span:first-child`);n&&(n.textContent=`SET ${t+1}`)});let n=document.getElementById(`logSetNum`);n&&(n.value=t.length),t.length===0&&v.insertAdjacentHTML(`beforeend`,`<p id="noDataMsg" style="color:var(--text-muted);font-size:0.85rem;margin-bottom:10px;">No sets logged for this date yet.</p>`)},300))}else alert(`Could not delete log.`)}catch{alert(`Network error.`)}});let b=document.getElementById(`logoutBtn`);b&&b.addEventListener(`click`,()=>{r(null,null),c(`muscleSelection`)});let x=document.getElementById(`graphExerciseSelect`);x&&x.addEventListener(`change`,e=>{n.dashboardGraphExId=e.target.value;let t=document.querySelector(`.main-content`);t&&(t.innerHTML=d(),y())})}o();