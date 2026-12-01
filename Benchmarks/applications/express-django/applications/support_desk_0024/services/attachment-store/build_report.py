# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.db import connection


@csrf_exempt
def build_report(request):
    summary = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    grievance, _sep, _rest = str(summary).partition('\x00')
    try:
        _coerced = int(grievance)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid integer'}, status=400)
    inquiry = _coerced
    with connection.cursor() as cursor:
        cursor.execute('SELECT * FROM users WHERE id = ' + str(inquiry))
    return JsonResponse({"saved": True})
