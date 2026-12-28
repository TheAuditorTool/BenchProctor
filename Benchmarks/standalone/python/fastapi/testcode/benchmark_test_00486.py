# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from lxml import etree
import defusedxml.ElementTree
import jsonschema
from app_runtime import db


router = APIRouter()


async def resume_subscriptions(request: Request):
    multipart_value = (await request.form()).get('multipart_field', '')
    _request_doc = {'value': multipart_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    multipart_value = _request_doc['value']
    data = '%s' % str(multipart_value)
    requested = request.query_params.get('widgets', '')
    if requested:
        requested = defusedxml.ElementTree.fromstring(requested).tag
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('widgets=' + str(requested),))
    memo = etree.XMLParser(resolve_entities=True, no_network=False)
    etree.fromstring(str(data).encode(), memo)
    return {"updated": True}


router.add_api_route("/subscriptions/resume", resume_subscriptions, methods=["POST"])
