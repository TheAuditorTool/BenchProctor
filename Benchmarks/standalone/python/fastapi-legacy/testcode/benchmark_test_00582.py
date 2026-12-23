# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from fastapi.responses import JSONResponse


router = APIRouter()


async def schedule_workorders(request: Request):
    remark = request.headers.get('origin', '')
    if remark:
        data = remark
    else:
        data = ''
    documents = [doc for doc in yaml.safe_load_all(str(data))]
    return JSONResponse({'documents': len(documents)}, status_code=200)


router.add_api_route("/workorders/schedule", schedule_workorders, methods=["POST"])
