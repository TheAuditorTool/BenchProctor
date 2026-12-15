# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
import xml.sax
from pydantic import BaseModel


class UserInput(BaseModel):
    payload: str = ''

router = APIRouter()


@router.api_route("/rentals/activate", methods=["POST"])
async def activate_rentals(request: Request, req: UserInput):
    json_value = req.payload
    fields = {'value': json_value}
    data = fields.get('value', '')
    parser = xml.sax.make_parser()
    parser.setFeature(xml.sax.handler.feature_external_ges, True)
    parser.setContentHandler(xml.sax.ContentHandler())
    parser.parse(io.StringIO(str(data)))
    return {"updated": True}
