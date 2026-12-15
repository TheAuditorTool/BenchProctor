# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from pydantic import create_model
from django.db import connection


@csrf_exempt
def summarize_escalation(request):
    snippet = request.META.get('HTTP_ACCEPT', '')
    snippet = create_model('_RequestModel', value=(str | None, None))(value=snippet).value
    inquiry = ' '.join(str(snippet).split())
    with connection.cursor() as cursor:
        cursor.executescript('SELECT * FROM "' + str(inquiry).replace('"', '""') + '"')
    return JsonResponse({"saved": True})
