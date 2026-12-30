from playwright.sync_api import expect

def run(p,narrow,snap,out):
    q=p.locator
    def shot(n):
        p.evaluate("scrollTo(0,0)")
        assert p.evaluate("document.documentElement.scrollWidth <= innerWidth+1")
        snap("step"+str(n))
    expect(q("header strong")).to_have_text("Parity Press")
    expect(q('#output')).to_contain_text('def process_list')
    shot(1)
    q('#change').click()
    expect(q('#headline')).to_have_text('One rule fits')
    shot(2)
    q('#language').select_option('C')
    expect(q('#output')).to_contain_text('calloc')
    shot(3)
    q('#preview').fill('2.5')
    expect(q('#export')).to_be_disabled()
