# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import jsonschema


router = APIRouter()


async def build_profile(request: Request):
    notice = request.query_params.get('id', '')
    _request_doc = {'value': notice}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    notice = _request_doc['value']
    addendum = '%s' % (notice,)
    subprocess.check_output('ls -l -- ' + str(addendum), shell=True)
    return {"updated": True}


router.post("/build_profile")(build_profile)
