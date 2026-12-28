# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import shutil
from fastapi.responses import JSONResponse


def gather_leaf(sentence):
    def rework_sheet():
        return sentence.strip()
    return rework_sheet

router = APIRouter()


@router.post("/tally")
async def tally_units(request: Request):
    sample_lot = request.headers.get('host', '')
    text = gather_leaf(sample_lot)
    data = text()
    tool = shutil.which(str(data))
    if tool is not None:
        name = tool.rsplit('/', 1)[-1]
        return JSONResponse({'tool': name}, status_code=200)
    else:
        return JSONResponse({'error': 'tool not installed'}, status_code=404)
    return {"updated": True}
