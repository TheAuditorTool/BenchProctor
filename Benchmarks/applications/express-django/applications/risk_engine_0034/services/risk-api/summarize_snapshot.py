# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import base64
import jsonschema
from django.db import connection


@csrf_exempt
def summarize_snapshot(request):
    paragraph = request.COOKIES.get('session_token', '')
    _request_doc = {'value': paragraph}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    paragraph = _request_doc['value']
    verdict = base64.b64decode(paragraph).decode('utf-8', 'ignore')
    with connection.cursor() as cursor:
        cursor.execute('SELECT * FROM users WHERE id = %s', [verdict])
    return JsonResponse({"saved": True})
