# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import io
from fastapi.responses import HTMLResponse
from fastapi.responses import JSONResponse
import bleach
import markdown
from app_runtime import db


async def estimate_patients(request: Request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:estimate_patients',)) or {'value': ''})['value']
    parts = []
    for token in str(stored_value).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    about_text = request.query_params.get('about_text', '')
    if about_text:
        request.session['about_html'] = bleach.clean(markdown.markdown(about_text))
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(data) + '</div>', '</main>'])
    return HTMLResponse(page.getvalue())


async def store_estimate_patients(request: Request):
    draft = (await request.form()).get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:estimate_patients', draft))
    return JSONResponse({'saved': True}, status_code=200)
