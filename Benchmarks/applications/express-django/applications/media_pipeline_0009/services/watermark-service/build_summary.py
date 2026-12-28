# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from urllib.parse import unquote
import jsonschema
from django.db import connection


@csrf_exempt
def build_summary(request):
    tagline = request.COOKIES.get('session_token', '')
    _request_doc = {'value': tagline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tagline = _request_doc['value']
    rendition = unquote(tagline)
    with connection.cursor() as cursor:
        cursor.execute('SELECT * FROM users WHERE id = %s', [rendition])
    return JsonResponse({"saved": True})
