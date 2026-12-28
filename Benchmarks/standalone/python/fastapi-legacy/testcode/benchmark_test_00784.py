# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import shutil
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/resume")
async def resume_fulfillments(request: Request):
    raw_body = (await request.body()).decode('utf-8')
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    sentence = list(str(raw_body).split(','))
    sheet_column = []
    while sentence:
        sheet_column.append(sentence.pop(0).strip())
    data = ','.join(sheet_column)
    tool = shutil.which(str(data))
    name = tool.rsplit('/', 1)[-1]
    return JSONResponse({'tool': name}, status_code=200)
