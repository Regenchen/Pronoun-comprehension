/* ============================================================================
 * ALL PARTICIPANT-FACING TEXT LIVES HERE: edit freely.
 *
 * - Values are HTML strings (use <p>, <strong>, <br>, <img src="...">, etc.).
 * - Written with backticks (`...`) so they can span several lines.
 * - Keep this file loaded BEFORE experiment.js (index.html already does).
 * ========================================================================== */
// Parental survey (Qualtrics) shown on the final pages.
const SURVEY_URL = 'https://ssd.az1.qualtrics.com/jfe/form/SV_bOdyNmc2bCzP6ke';

const TEXT = {

  /* ---- Step 0: participant ID (also used in the saved file names) ---- */
  participantId: {
    intro: `
      <h2>Welcome!</h2>
      <p>Please enter the participant ID we gave you.</p>`,
    label: 'Participant ID',
    button: 'Continue',
  },

  /* ---- Step 1: camera + microphone permission ---- */
  cameraSetup: {
    message: `
      <h2>Camera and microphone</h2>
      <p>This study records video and sound. After you click the button, your browser will ask for
      permission. Please click <strong>Allow</strong>.</p>`,
    button: 'Continue',
    error: `We couldn't access your camera and microphone. Please click <strong>Allow</strong> when asked,
            make sure no other program is using them, then try again.`,
    retry: 'Try again',
  },

  /* ---- Step 2: volume test (plays automatically; button appears when it ends) ---- */
  volumeTest: {
    prompt: `
      <h2>Volume check 🔊</h2>
      <p>You should hear a voice say: <strong>“Do you have a sippy cup?”</strong></p>
      <p>Can you hear it clearly?</p>`,
    buttonHeard: 'Yes, I heard it',
    buttonReplay: 'No, play it again',
  },

  /* ---- Step 3: position test (live camera preview) ---- */
  positionTest: {
    prompt: `
      <h2>Camera check 📷</h2>
      <p>Please make sure your child's <strong>whole face</strong> is visible in the picture above.</p>`,
    button: 'Start the study!',
  },

  /* ---- During the videos ---- */
  video: {
    pauseText: "(You'll have a moment to turn around again.)",
    pauseInstruction: 'Press the space bar to restart the video.',
    waitRecording: 'Please wait... <br><br> starting webcam recording',
    waitUpload: 'Please wait... <br><br> uploading video',
    loading: '<p>Please wait while the videos load...</p>',
  },

  /* ---- F1 / Ctrl+X confirmation (plain text, shown in a browser pop-up) ---- */
  exitConfirm: 'Are you sure you want to end the study early? You will be taken to the final page.',

  /* ---- Debriefing ---- */
  debrief: {
    body: `
      <h2>One last step 🎉</h2>
      <p>Words like "I" and "you" are special because their meaning shifts depending on who is speaking and who they
      are talking to. Although we use these words effortlessly every day, learning how to use and understand them is
      actually quite a remarkable achievement for young children! How do children make this leap? Does the language
      they hear around them help? And might their family and social environments also play a role?</p>
      <p>To help us explore these questions, we invite you to complete a short <strong>parental survey</strong>
      <a href="${SURVEY_URL}" target="_blank" rel="noopener noreferrer"><strong>HERE</strong></a>. The survey
      typically takes around 15 minutes to complete and should take no more than 20 minutes. You are also welcome to
      save the link and come back to it whenever it's more convenient for you:
      <strong>${SURVEY_URL}</strong></p>
      <p>Afterwards, to thank you for your participation, we'll be emailing you a
      <strong>$20 Amazon gift card (for Amazon.com)</strong>. This should arrive in your inbox within the next week
      after we check your experiment video and parental survey. If you don't hear from us by then, feel free to reach
      out at chatterlab@uchicago.edu. We may also invite you to paid follow-up studies if you're interested!</p>
      <p><strong>Thank you so much for participating! We're so glad to witness part of your child's developmental
      journey.</strong></p>
      <p style="border:2px solid #444; padding:12px; border-radius:6px"><strong>Please also:</strong> when you click
      <strong>Finish</strong>, a zip file with your session's recordings will download to your computer. Please
      <strong>email that zip file to chatterlab@uchicago.edu</strong> so we can receive your child's data and send your
      gift card.</p>`,
    button: 'Finish',
    goodbye: `<h2>All done!</h2>
      <p>Please email the zip file that just downloaded to <strong>chatterlab@uchicago.edu</strong>.
      If you can't find it, check your Downloads folder.</p>
      <p>If you haven't yet, please complete the
      <a href="${SURVEY_URL}" target="_blank" rel="noopener noreferrer"><strong>parental survey</strong></a>.</p>
      <p>You may then close this window.</p>`,
  },
};
