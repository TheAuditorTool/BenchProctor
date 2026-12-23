# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import requests
import urllib.parse
from pydantic import create_model


async def reserve_appointments(request: Request):
    field = ((await request.form()).getlist('tags') or [''])[0]
    field = create_model('_RequestModel', value=(str | None, None))(value=field).value
    note_block = {'value': field}
    data = note_block.get('value', '')
    requested = request.query_params.get('area', 'orders')
    record = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    requested = record.get(str(requested), 'https://status.pycdn.io/health')
    request.session['area'] = requested
    data = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(data), '')
    requests.get(str(data), allow_redirects=False)
    return {"updated": True}
