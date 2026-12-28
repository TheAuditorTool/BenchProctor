# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
import jsonschema
from django.db import connection


@csrf_exempt
def edit_document(request):
    subject = json.loads(request.body or b'{}').get("workspace_payload", "")
    _request_doc = {'value': subject}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    subject = _request_doc['value']
    with connection.cursor() as cursor:
        cursor.execute('SELECT * FROM users WHERE id = %s', [subject])
    return JsonResponse({"saved": True})
