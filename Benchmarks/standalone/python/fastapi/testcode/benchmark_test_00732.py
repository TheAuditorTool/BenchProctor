# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from lxml import etree
import io
from pydantic import BaseModel
from fastapi.responses import JSONResponse


class UserInput(BaseModel):
    payload: str = ''

router = APIRouter()


@router.api_route("/plans/summarize", methods=["POST"])
async def summarize_plans(request: Request, req: UserInput):
    json_value = req.payload
    doc = etree.ElementTree(file=io.BytesIO(str(json_value).encode()), parser=etree.XMLParser(resolve_entities=True, no_network=False))
    return JSONResponse({'root': doc.getroot().tag}, status_code=200)
