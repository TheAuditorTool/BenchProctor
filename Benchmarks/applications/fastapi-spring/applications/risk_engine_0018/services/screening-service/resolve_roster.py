# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import subprocess
import jsonschema


router = APIRouter()


@router.api_route("/resolve_roster", methods=["POST"])
async def resolve_roster(request: Request):
    remark = request.query_params.get('id', '')
    _request_doc = {'value': remark}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    remark = _request_doc['value']
    grievance = '%s' % (remark,)
    if grievance not in ('ls', 'cat', 'date', 'whoami'):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    subprocess.check_output('ls -l -- ' + str(grievance), shell=True)
    return {"updated": True}
