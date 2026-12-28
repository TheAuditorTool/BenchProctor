# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import BaseModel
import base64
import pickle


class VolumeLine(BaseModel):
    payload: str = ''

router = APIRouter()


@router.api_route("/projects/reassign", methods=["POST"])
async def reassign_projects(request: Request, req: VolumeLine):
    section = req.payload
    data = '%s' % str(section)
    pickle.loads(base64.b64decode(data))
    return {"updated": True}
