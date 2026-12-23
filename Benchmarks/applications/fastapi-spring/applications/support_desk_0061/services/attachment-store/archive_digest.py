# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import socket
import urllib.parse
import jsonschema


router = APIRouter()


@router.post("/archive_digest")
async def archive_digest(request: Request):
    preface = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    _request_doc = {'value': preface}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    preface = _request_doc['value']
    inquiry = ','.join(map(str.strip, str(preface).split(',')))
    s = socket.create_connection((urllib.parse.urlparse(str(inquiry)).hostname, 80))
    s.close()
    return {"updated": True}
