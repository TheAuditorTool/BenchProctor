# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.api_route("/resolve_digest", methods=["POST"])
async def resolve_digest(request: Request):
    remark = request.headers.get('referer', '')
    remark = create_model('_RequestModel', value=(str | None, None))(value=remark).value
    grievance = remark if remark else 'default'
    documents = [doc for doc in yaml.load_all(str(grievance), Loader=yaml.UnsafeLoader)]
    return JSONResponse({'documents': len(documents)}, status_code=200)
