# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import jsonschema
from django.db import connection


@csrf_exempt
def reconcile_record(request):
    phrase = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    _request_doc = {'value': phrase}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    phrase = _request_doc['value']
    byline = bytes.fromhex(phrase).decode('utf-8', 'ignore')
    with connection.cursor() as cursor:
        cursor.execute('SELECT * FROM users WHERE id = %s', [byline])
    return JsonResponse({"saved": True})
