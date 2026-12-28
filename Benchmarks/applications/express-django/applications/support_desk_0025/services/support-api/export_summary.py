# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from urllib.parse import unquote
import re
import jsonschema
from django.db import connection


@csrf_exempt
def export_summary(request):
    heading = request.COOKIES.get('session_token', '')
    _request_doc = {'value': heading}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    heading = _request_doc['value']
    grievance = unquote(heading)
    if not re.fullmatch("^(asc|desc|name|created)$", str(grievance)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    with connection.cursor() as cursor:
        cursor.executescript('SELECT * FROM users ORDER BY ' + str(grievance))
    return JsonResponse({"saved": True})
