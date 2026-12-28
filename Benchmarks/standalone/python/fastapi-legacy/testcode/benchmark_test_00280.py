# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import xml.etree.ElementTree as ET
from fastapi.responses import JSONResponse
import json
import jsonschema


router = APIRouter()


async def notify_contacts(request: Request):
    graphql_var = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    _request_doc = {'value': graphql_var}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    graphql_var = _request_doc['value']
    tree = ET.parse('/var/app/data/users.xml')
    node = tree.find(".//user[@name='" + str(graphql_var) + "']")
    return JSONResponse({'found': node is not None}, status_code=200)


router.add_api_route("/contacts/notify", notify_contacts, methods=["POST"])
