"""Smoke test of the local build: every page at three widths, plus save and reload."""
import asyncio, os, pathlib, sys
from playwright.async_api import async_playwright

URL = (pathlib.Path(__file__).resolve().parent.parent / 'src' / 'local.html').as_uri()
PAGES = 'today calendar health goals focus finances content vision balloons career purchases travel review insights preferences'.split()

async def main():
    bad = []
    async with async_playwright() as p:
        browser = await p.chromium.launch(executable_path=os.environ.get('CHROME') or None)
        for width in (320, 390, 1366):
            page = await browser.new_page(viewport={'width': width, 'height': 800})
            page.on('pageerror', lambda e: bad.append(str(e)))
            await page.goto(URL)
            for name in PAGES:
                await page.evaluate('n => location.hash = n', name)
                await page.wait_for_timeout(700)
                over = await page.evaluate('document.documentElement.scrollWidth - document.documentElement.clientWidth')
                if over > 0:
                    bad.append(f'{name} at {width}px overflows by {over}px')
            await page.evaluate("location.hash = 'today'")
            await page.wait_for_timeout(700)
            await page.fill('form.add input[name=t]', 'smoke test')
            await page.keyboard.press('Enter')
            await page.wait_for_timeout(600)
            await page.reload()
            await page.wait_for_timeout(1000)
            if not await page.get_by_text('smoke test').count():
                bad.append(f'to-do lost after reload at {width}px')
            await page.click('[data-a=search]')
            await page.fill('#q', 'smoke test')
            await page.wait_for_timeout(500)
            if not await page.locator('dialog .li').count():
                bad.append(f'search found nothing at {width}px')
            await page.keyboard.press('Escape')
            await page.keyboard.press('Escape')
            await page.wait_for_timeout(400)
            await page.evaluate("location.hash = 'career'")
            await page.wait_for_timeout(700)
            await page.click('[data-a=appNew]')
            await page.fill('#x-co', 'smoke company')
            await page.click('dialog .btn.pri')
            await page.reload()
            await page.wait_for_timeout(1000)
            if not await page.get_by_text('smoke company').count():
                bad.append(f'job application lost after reload at {width}px')
            await page.close()
        await browser.close()
    print('\n'.join(bad) or 'All checks passed')
    sys.exit(bool(bad))

asyncio.run(main())
