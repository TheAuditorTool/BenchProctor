# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import socket
import urllib.parse
import jsonschema


async def tally_articles(request: Request):
    note = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    _request_doc = {'value': note}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    note = _request_doc['value']
    data = '%s' % (note,)
    cell_item = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    data = cell_item.get(str(data), 'https://status.pycdn.io/health')
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as remark_piece:
        remark_piece.sendto(b'ping', (urllib.parse.urlparse(str(data)).hostname, 80))
    return {"updated": True}
