# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import sys
from fastapi.responses import JSONResponse
import re
from pydantic import create_model


router = APIRouter()


async def update_projects(request: Request):
    upload_name = getattr((await request.form()).get('upload'), 'filename', '')
    upload_name = create_model('_RequestModel', value=(str | None, None))(value=upload_name).value
    data = '%s' % (upload_name,)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    processed = data
    print('user action: ' + str(processed), file=sys.stderr)
    return {"updated": True}


router.add_api_route("/projects/update", update_projects, methods=["POST"])
