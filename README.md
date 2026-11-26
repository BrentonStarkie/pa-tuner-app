# PA Tuner

The PA Tuner phone web app, built files only. It is being built in stages; at present the page is a capture
check: load a reference track (WAV), tap Measure, and it records from the microphone with echo cancellation,
noise suppression and automatic gain requested off, measures as it records, stops itself, and saves the capture
(32-bit float WAV) with its result (JSON).

Everything runs on the device; nothing is uploaded. Served here over HTTPS so a phone's browser will open the
microphone.
