# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import shutil
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


async def review_contacts(request: Request):
    excerpt = request.headers.get('authorization', '')
    excerpt = create_model('_RequestModel', value=(str | None, None))(value=excerpt).value
    subject_tile = {'value': '', 'mode': 'plain'} | {'value': excerpt}
    data = subject_tile['value']
    tool = shutil.which(str(data))
    if tool is None:
        return JSONResponse({'error': 'tool not installed'}, status_code=404)
    name = tool.rsplit('/', 1)[-1]
    return JSONResponse({'tool': name}, status_code=200)


router.add_api_route("/contacts/review", review_contacts, methods=["POST"])
