# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
import defusedxml.ElementTree
import jsonschema
from app_runtime import db


router = APIRouter()


@router.api_route("/grants/duplicate", methods=["POST"])
async def duplicate_grants(request: Request):
    multipart_value = (await request.form()).get('multipart_field', '')
    _request_doc = {'value': multipart_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    multipart_value = _request_doc['value']
    collect_group = lambda snapshot: snapshot.strip()
    data = collect_group(multipart_value)
    requested = request.query_params.get('columns', '<columns/>')
    requested = defusedxml.ElementTree.fromstring(requested, forbid_dtd=True).tag
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('columns=' + str(requested),))
    for _event, element in defusedxml.ElementTree.iterparse(io.BytesIO(str(data).encode()), events=('end',)):
        element.clear()
    return {"updated": True}
