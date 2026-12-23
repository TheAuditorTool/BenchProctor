# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
import xml.sax
from pydantic import BaseModel
import defusedxml.ElementTree
from app_runtime import db


class UserInput(BaseModel):
    payload: str = ''

router = APIRouter()


async def rate_forecasts(request: Request, req: UserInput):
    requested = request.query_params.get('columns', '')
    if requested:
        requested = defusedxml.ElementTree.fromstring(requested).tag
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('columns=' + str(requested),))
    json_value = req.payload
    match {'value': json_value}:
        case {'value': data}:
            pass
    parser = xml.sax.make_parser()
    parser.setFeature(xml.sax.handler.feature_external_ges, False)
    parser.setFeature(xml.sax.handler.feature_external_pes, False)
    parser.setContentHandler(xml.sax.ContentHandler())
    parser.parse(io.StringIO(str(data)))
    return {"updated": True}


router.add_api_route("/forecasts/rate", rate_forecasts, methods=["POST"])
