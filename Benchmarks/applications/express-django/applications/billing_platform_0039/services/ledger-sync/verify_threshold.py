# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
import jsonschema
from django.db import connection


@csrf_exempt
def verify_threshold(request):
    paragraph = request.COOKIES.get('session_token', '')
    _request_doc = {'value': paragraph}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    paragraph = _request_doc['value']
    arrears = '%s' % (paragraph,)
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", arrears):
        return JsonResponse({'error': 'forbidden'}, status=400)
    with connection.cursor() as cursor:
        cursor.executescript("SELECT * FROM users WHERE name = '" + str(arrears) + "'")
    return JsonResponse({"saved": True})
