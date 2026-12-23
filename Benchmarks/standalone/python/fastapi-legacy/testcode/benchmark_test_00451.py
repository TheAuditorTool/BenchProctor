# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import JSONResponse
import jsonschema
from app_runtime import db


async def settle_subscriptions(request: Request):
    requested = request.query_params.get('audience', 'team')
    if requested == 'all' and request.session.get('role') != 'admin':
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('audience=' + str(requested),))
    caption = ((await request.form()).getlist('tags') or [''])[0]
    _request_doc = {'value': caption}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    caption = _request_doc['value']
    piece_block = {'value': '', 'mode': 'plain'} | {'value': caption}
    data = piece_block['value']
    ids = [item.strip() for item in str(data).split(',') if item.strip()]
    db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
    return JSONResponse({'deleted': len(ids)}, status_code=200)
