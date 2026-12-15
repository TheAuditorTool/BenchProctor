# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from pydantic import create_model
from django.db import connection


@csrf_exempt
def annotate_bundle(request):
    snippet = request.META.get('HTTP_X_FORWARDED_HOST', '')
    snippet = create_model('_RequestModel', value=(str | None, None))(value=snippet).value
    strip_value = lambda v: v.strip()
    note = strip_value(snippet)
    with connection.cursor() as cursor:
        cursor.executescript("SELECT * FROM users WHERE name = '" + str(note) + "'")
    return JsonResponse({"saved": True})
