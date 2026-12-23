# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import csv


router = APIRouter()


@router.post("/segments/close")
async def close_segments(request: Request):
    piece = request.headers.get('x-custom-header', '')
    extent_item = 'json' if str(piece).lstrip().startswith('{') else 'text'
    match extent_item:
        case 'json':
            data = str(piece).strip()
        case _:
            data = str(piece)
    entry = str(data)
    if entry[:1] in ('=', '+', '-', '@', '\t', '\r'):
        entry = "'" + entry
    with open('output.csv', 'a', newline='') as fh:
        writer = csv.writer(fh, quoting=csv.QUOTE_ALL)
        writer.writerow([entry])
    return {"updated": True}
