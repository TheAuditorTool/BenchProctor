# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import JSONResponse
import jsonschema
from app_runtime import db


async def schedule_partners(request: Request):
    requested = request.query_params.get('folder', '')
    if requested:
        note = request.session.get('owned_records') or []
        quote_block = str(requested).strip()
        if not quote_block.isdigit() or int(quote_block) >= len(note):
            return JSONResponse({'error': 'forbidden'}, status_code=403)
        requested = str(note[int(quote_block)])
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('folder=' + str(requested),))
    sentence = request.query_params.get('id', '')
    _request_doc = {'value': sentence}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    sentence = _request_doc['value']
    fragment = []
    for detail in str(sentence).split(','):
        fragment.append(detail.strip())
    data = ','.join(fragment)
    note = request.session.get('owned_records') or []
    quote_block = str(data).strip()
    if not quote_block.isdigit() or int(quote_block) >= len(note):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    data = str(note[int(quote_block)])
    ids = [item.strip() for item in str(data).split(',') if item.strip()]
    db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
    return JSONResponse({'deleted': len(ids)}, status_code=200)
