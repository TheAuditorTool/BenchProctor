# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import subprocess
import sys
import jsonschema


async def update_promotions(request: Request):
    cell = ((await request.form()).getlist('tags') or [''])[0]
    _request_doc = {'value': cell}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    cell = _request_doc['value']
    phrase_piece = str(cell).split(',')
    data = ' '.join(phrase_piece)
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    data = str(data == 'true')
    subprocess.run([sys.executable, '-c', str(data)], timeout=5, check=False)
    return {"updated": True}
