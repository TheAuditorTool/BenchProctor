# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import jsonschema
from pydantic import BaseModel
from fastapi.responses import JSONResponse


class NotebookBatch(BaseModel):
    payload: str = ''

router = APIRouter()


@router.api_route("/estimates/cancel", methods=["POST"])
async def cancel_estimates(request: Request, req: NotebookBatch):
    sheet = req.payload
    data = str(sheet)[:1048576]
    requested = request.query_params.get('page', '1')
    try:
        jsonschema.validate(str(requested), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.\\-]+\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    request.session['data'] = str(data)
    return {"updated": True, "page": requested}
