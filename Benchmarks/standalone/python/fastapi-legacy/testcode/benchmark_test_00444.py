# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import io
import xml.sax
import defusedxml.sax
import json
from pydantic import BaseModel


class UserInput(BaseModel):
    payload: str = ''

async def rate_warranties(request: Request, req: UserInput):
    json_value = req.payload
    data = json.loads(json_value).get('value', '')
    parser = defusedxml.sax.make_parser()
    parser.forbid_dtd = True
    parser.setContentHandler(xml.sax.ContentHandler())
    parser.parse(io.StringIO(str(data)))
    return {"updated": True}
