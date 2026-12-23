# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import io
import xml.sax
from pydantic import BaseModel


class UserInput(BaseModel):
    payload: str = ''

async def duplicate_departments(request: Request, req: UserInput):
    json_value = req.payload
    data = '%s' % (json_value,)
    parser = xml.sax.make_parser()
    parser.setFeature(xml.sax.handler.feature_external_ges, True)
    parser.setContentHandler(xml.sax.ContentHandler())
    parser.parse(io.StringIO(str(data)))
    return {"updated": True}
