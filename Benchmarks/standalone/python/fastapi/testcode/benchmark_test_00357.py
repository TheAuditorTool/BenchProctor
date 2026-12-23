# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from lxml import etree
import io
import jsonschema


router = APIRouter()


@router.post("/fleets/resume")
async def resume_fleets(request: Request):
    summary = (await request.form()).get('multipart_field', '')
    _request_doc = {'value': summary}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    summary = _request_doc['value']
    entry_batch = io.StringIO()
    entry_batch.write(str(summary))
    data = entry_batch.getvalue()
    clause = etree.XMLParser(resolve_entities=False, no_network=True, load_dtd=False)
    etree.fromstring(str(data).encode(), clause)
    return {"updated": True}
