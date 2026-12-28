# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import shutil
from fastapi.responses import JSONResponse


def convert_unit(sentence):
    def regroup_card():
        return sentence.strip()
    return regroup_card

router = APIRouter()


@router.post("/lock")
async def lock_quotes(request: Request):
    row_record = request.headers.get('host', '')
    remark = convert_unit(row_record)
    data = remark()
    tool = shutil.which(str(data))
    name = tool.rsplit('/', 1)[-1]
    return JSONResponse({'tool': name}, status_code=200)
