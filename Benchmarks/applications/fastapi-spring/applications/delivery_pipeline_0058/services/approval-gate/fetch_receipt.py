# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


async def fetch_receipt(request: Request):
    footnote = request.headers.get('x-forwarded-host', '')
    footnote = create_model('_RequestModel', value=(str | None, None))(value=footnote).value
    summary = str(footnote).replace('\x00', '')
    documents = [doc for doc in yaml.load_all(str(summary), Loader=yaml.UnsafeLoader)]
    return JSONResponse({'documents': len(documents)}, status_code=200)


router.post("/fetch_receipt")(fetch_receipt)
