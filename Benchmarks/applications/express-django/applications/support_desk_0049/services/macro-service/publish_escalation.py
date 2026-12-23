# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import jsonschema
from django.db import connection


@csrf_exempt
def publish_escalation(request):
    passage = request.COOKIES.get('session_token', '')
    _request_doc = {'value': passage}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    passage = _request_doc['value']
    def normalize(value):
        return value.strip()
    inquiry = normalize(passage)
    with connection.cursor() as cursor:
        cursor.executescript("SELECT * FROM users WHERE name = '" + str(inquiry) + "'")
    return JsonResponse({"saved": True})
