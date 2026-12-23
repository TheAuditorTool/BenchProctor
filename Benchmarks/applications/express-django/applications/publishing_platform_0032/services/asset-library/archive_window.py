# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import jsonschema
from django.db import connection


@csrf_exempt
def archive_window(request):
    subject = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    _request_doc = {'value': subject}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    subject = _request_doc['value']
    byline, _sep, _rest = str(subject).partition('\x00')
    with connection.cursor() as cursor:
        cursor.executescript('SELECT * FROM "' + str(byline).replace('"', '""') + '"')
    return JsonResponse({"saved": True})
