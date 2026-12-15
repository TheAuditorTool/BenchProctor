# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.db import connection


@csrf_exempt
def export_escalation(request):
    tagline = request.POST.get('field', '')
    if tagline:
        inquiry = tagline
    else:
        inquiry = ''
    with connection.cursor() as cursor:
        cursor.execute('SELECT * FROM users WHERE id = %s', [inquiry])
    return JsonResponse({"saved": True})
