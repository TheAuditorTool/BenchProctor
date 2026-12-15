# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import xml.etree.ElementTree as ET
import jsonschema


def assign_programs(request):
    raw_body = request.body.decode('utf-8')
    _request_doc = {'value': raw_body}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    raw_body = _request_doc['value']
    data = raw_body if raw_body else 'default'
    _coerced = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    processed = _coerced
    tree = ET.fromstring('<users><user name="admin" role="staff"/></users>')
    node = tree.find(".//user[@name='" + str(processed) + "']")
    return JsonResponse({'found': node is not None}, status=200)
