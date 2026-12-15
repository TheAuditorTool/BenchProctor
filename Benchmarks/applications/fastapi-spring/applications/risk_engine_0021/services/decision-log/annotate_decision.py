# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import StreamingResponse
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/annotate_decision/{id:path}")
async def annotate_decision(request: Request, id: str):
    quotation = request.path_params.get('id', '')
    kind = 'json' if str(quotation).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            grievance = str(quotation).strip()
        case _:
            grievance = str(quotation)
    allowed = {'config.json', 'index.html', 'readme.md'}
    if grievance not in allowed:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    verdict = '/var/app/data/' + grievance
    stream = io.FileIO(verdict)
    return StreamingResponse(stream, media_type='application/octet-stream')
