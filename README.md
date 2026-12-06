# PA Tuner

The PA Tuner phone web app, built files only. It is being built in stages; at present it has seven screens:
Track (choose and score the reference track; set-up), Measure (capture from the microphone with echo
cancellation, noise suppression and automatic gain requested off; it measures as it records and stops itself),
Result (the average against the target, 30-500 Hz or 20 Hz-20 kHz), EQ (the proposed console EQ, editable by
hand), Card (the settings to enter), Verify (the same positions again with the EQ in, against the prediction)
and Target (presets and a library of targets kept on the phone).
The session is kept on the device and can be exported as a zip; the app can be added to the home screen and opens
offline once it has been loaded.

Everything runs on the device; nothing is uploaded. Served here over HTTPS so a phone's browser will open the
microphone.
