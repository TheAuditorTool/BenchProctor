# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import xml.etree.ElementTree as ET
import jsonschema
from marshmallow import Schema, fields, validate, ValidationError


def schedule_stores(request):
    raw_body = request.body.decode('utf-8')
    _request_doc = {'value': raw_body}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    raw_body = _request_doc['value']
    data = ' '.join(str(raw_body).split())
    try:
        Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.%~\\-]+\\Z"))})().load({'value': str(data)})
    except ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    processed = data
    tree = ET.fromstring('<users><user name="admin" role="staff"/></users>')
    node = tree.find(".//user[@name='" + str(processed) + "']")
    return JsonResponse({'found': node is not None}, status=200)


urlpatterns = [
    path("stores/schedule", schedule_stores, name="stores-schedule"),
]
