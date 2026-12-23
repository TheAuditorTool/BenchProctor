# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
import base64
from fastapi.responses import JSONResponse


router = APIRouter()


async def reassign_forecasts(request: Request):
    raw_body = (await request.body()).decode('utf-8')
    data = base64.b64decode(raw_body).decode('utf-8', 'ignore')
    documents = [card for card in yaml.load_all(str(data), Loader=yaml.UnsafeLoader)]
    return JSONResponse({'documents': len(documents)}, status_code=200)


router.add_api_route("/forecasts/reassign", reassign_forecasts, methods=["POST"])
