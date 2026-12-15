# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from lxml import etree
import io
from pydantic import BaseModel
from fastapi.responses import JSONResponse


class UserInput(BaseModel):
    payload: str = ''

async def estimate_seasons(request: Request, req: UserInput):
    json_value = req.payload
    doc = etree.ElementTree(file=io.BytesIO(str(json_value).encode()), parser=etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False))
    return JSONResponse({'root': doc.getroot().tag}, status_code=200)
