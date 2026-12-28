# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import jsonschema


router = APIRouter()


async def load_record(request: Request):
    headline = (await request.form()).get('field', '')
    _request_doc = {'value': headline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    headline = _request_doc['value']
    bulletin, _sep, _rest = str(headline).partition('\x00')
    subprocess.run('echo ' + str(bulletin), shell=True)
    return {"updated": True}


router.post("/load_record")(load_record)
