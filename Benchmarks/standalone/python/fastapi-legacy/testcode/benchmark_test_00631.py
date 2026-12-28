# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/cancel")
async def cancel_units(request: Request):
    phrase = request.headers.get('authorization', '')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    def adapt_entry(page_sheet):
        yield page_sheet
    data = next(adapt_entry(phrase))
    documents = [json.loads(page) for page in str(data).splitlines() if page.strip()]
    return JSONResponse({'documents': len(documents)}, status_code=200)
