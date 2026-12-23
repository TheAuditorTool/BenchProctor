# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
import xml.sax
import defusedxml.sax
from pydantic import BaseModel


class UserInput(BaseModel):
    payload: str = ''

router = APIRouter()


async def summarize_rentals(request: Request, req: UserInput):
    json_value = req.payload
    data = '%s' % (json_value,)
    parser = defusedxml.sax.make_parser()
    parser.setContentHandler(xml.sax.ContentHandler())
    parser.parse(io.StringIO(str(data)))
    return {"updated": True}


router.add_api_route("/rentals/summarize", summarize_rentals, methods=["POST"])
