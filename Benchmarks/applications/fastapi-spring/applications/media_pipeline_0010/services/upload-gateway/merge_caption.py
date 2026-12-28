# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import jsonschema


router = APIRouter()


@router.api_route("/merge_caption", methods=["POST"])
async def merge_caption(request: Request):
    phrase = (await request.form()).get('field', '')
    _request_doc = {'value': phrase}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    phrase = _request_doc['value']
    def normalize(value):
        return value.strip()
    rendition = normalize(phrase)
    subprocess.call(['echo', rendition], shell=False)
    return {"updated": True}
