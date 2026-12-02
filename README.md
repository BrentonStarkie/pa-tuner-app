# PA Tuner

The PA Tuner phone web app, built files only. It is being built in stages; at present it has five screens:
Track (choose and score the reference track; set-up), Measure (capture from the microphone with echo
cancellation, noise suppression and automatic gain requested off; it measures as it records and stops itself),
Result (the average against the target), EQ (the proposed console EQ) and Card (the settings to enter).
The session is kept on the device and can be exported as a zip; the app can be added to the home screen and opens
offline once it has been loaded.

Everything runs on the device; nothing is uploaded. Served here over HTTPS so a phone's browser will open the
microphone.
