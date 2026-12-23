# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import jsonschema


router = APIRouter()


@router.api_route("/merge_checkpoint", methods=["POST"])
async def merge_checkpoint(request: Request):
    footnote = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    _request_doc = {'value': footnote}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    footnote = _request_doc['value']
    pending = list(str(footnote).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    consignment = ','.join(collected)
    requests.head(str(consignment), allow_redirects=False, timeout=5)
    return {"updated": True}
