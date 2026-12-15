# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import re
import jsonschema


router = APIRouter()


async def build_profile(request: Request):
    memo = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    _request_doc = {'value': memo}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    memo = _request_doc['value']
    rendition = re.fullmatch(r'(.*)', str(memo), re.DOTALL).group(1)
    os.unlink('/var/app/data/' + str(rendition))
    return {"updated": True}


router.add_api_route("/build_profile", build_profile, methods=["POST"])
