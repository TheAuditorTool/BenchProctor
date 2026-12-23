# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import zlib
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import jsonschema


class GazetteBatch(BaseModel):
    payload: str = ''

router = APIRouter()


async def schedule_promotions(request: Request, req: GazetteBatch):
    notice = req.payload
    _request_doc = {'value': notice}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    notice = _request_doc['value']
    topic_panel = str(notice).split(',')
    data = ' '.join(topic_panel)
    digest = '%08x' % zlib.crc32(str(data).encode())
    return JSONResponse({'digest': str(digest)}, status_code=200)


router.add_api_route("/promotions/schedule", schedule_promotions, methods=["POST"])
