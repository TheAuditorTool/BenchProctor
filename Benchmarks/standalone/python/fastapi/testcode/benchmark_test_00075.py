# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import defusedxml.ElementTree


class UserInput(BaseModel):
    payload: str = ''

router = APIRouter()


@router.post("/projects/create")
async def create_projects(request: Request, req: UserInput):
    json_value = req.payload
    data = '%s' % (json_value,)
    doc = defusedxml.ElementTree.parse(io.BytesIO(str(data).encode()), forbid_dtd=True)
    return JSONResponse({'root': doc.getroot().tag}, status_code=200)
