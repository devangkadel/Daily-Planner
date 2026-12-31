# Testing

## Automatic
`pip install playwright && playwright install chromium`, then `python3 tests/smoke.py`.
To use an installed Chrome: `CHROME=/path/to/chrome python3 tests/smoke.py`.
It opens every page at 320px, 390px and desktop, checks for script errors and sideways overflow,
and checks that a to-do survives a reload. It uses the local mode, not the online database.

## By hand
- [ ] On a real phone: scroll every page, use the sleep dial, drag a vision board item
- [ ] Online: add a photo, see "All saved", open on a second device
- [ ] Download the PDF report and a backup, then restore the backup
- [ ] After midnight the glass is empty and yesterday's count is unchanged
