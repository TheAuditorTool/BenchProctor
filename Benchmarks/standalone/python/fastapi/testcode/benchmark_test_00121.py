# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from lxml import etree
import io
import jsonschema


router = APIRouter()


@router.api_route("/shifts/plan", methods=["POST"])
async def plan_shifts(request: Request):
    summary = (await request.form()).get('multipart_field', '')
    _request_doc = {'value': summary}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    summary = _request_doc['value']
    note_block = io.StringIO()
    note_block.write(str(summary))
    data = note_block.getvalue()
    draft = etree.XMLParser(resolve_entities=True, no_network=False)
    etree.fromstring(str(data).encode(), draft)
    return {"updated": True}
