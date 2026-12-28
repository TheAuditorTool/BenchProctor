# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import jsonschema


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


async def enrich_bundle(request: Request):
    heading = (await request.form()).get('field', '')
    _request_doc = {'value': heading}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    heading = _request_doc['value']
    reader = make_reader(heading)
    handshake = reader()
    subprocess.check_output(['ls', '-l', '--', handshake])
    return {"updated": True}


router.post("/enrich_bundle")(enrich_bundle)
