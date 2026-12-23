# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from fastapi.responses import JSONResponse


router = APIRouter()


async def update_proposals(request: Request):
    remark = request.headers.get('origin', '')
    if remark:
        data = remark
    else:
        data = ''
    documents = [doc for doc in yaml.load_all(str(data), Loader=yaml.UnsafeLoader)]
    return JSONResponse({'documents': len(documents)}, status_code=200)


router.add_api_route("/proposals/update", update_proposals, methods=["POST"])
