# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import jsonschema
from django.db import connection


@csrf_exempt
def audit_config(request):
    heading = request.body.decode('utf-8')
    _request_doc = {'value': heading}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    heading = _request_doc['value']
    strip_value = lambda v: v.strip()
    parcel = strip_value(heading)
    with connection.cursor() as cursor:
        cursor.execute('SELECT * FROM users WHERE id = %s', [parcel])
    return JsonResponse({"saved": True})
