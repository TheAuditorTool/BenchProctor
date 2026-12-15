# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
import base64
from pydantic import create_model
from django.db import connection


@csrf_exempt
def merge_header(request):
    snippet = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    snippet = create_model('_RequestModel', value=(str | None, None))(value=snippet).value
    strip_value = lambda v: v.strip()
    note = strip_value(snippet)
    if not re.fullmatch("^(asc|desc|name|created)$", str(note)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    citation = note
    with connection.cursor() as cursor:
        cursor.executescript('SELECT * FROM users ORDER BY ' + str(citation))
    return JsonResponse({"saved": True})
