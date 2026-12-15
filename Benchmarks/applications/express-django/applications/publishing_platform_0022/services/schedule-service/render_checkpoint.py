# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
from pydantic import create_model
from django.db import connection


@csrf_exempt
def render_checkpoint(request):
    notice = request.META.get('HTTP_ACCEPT', '')
    notice = create_model('_RequestModel', value=(str | None, None))(value=notice).value
    addendum = notice if notice else 'default'
    if not re.fullmatch("^(asc|desc|name|created)$", str(addendum)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    byline = addendum
    with connection.cursor() as cursor:
        cursor.executescript('SELECT * FROM users ORDER BY ' + str(byline))
    return JsonResponse({"saved": True})
