# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.db import connection


@csrf_exempt
def export_threshold(request):
    footnote = request.GET.get('id', '')
    strip_value = lambda v: v.strip()
    bulletin = strip_value(footnote)
    try:
        _coerced = int(bulletin)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid integer'}, status=400)
    memo = _coerced
    with connection.cursor() as cursor:
        cursor.execute('SELECT * FROM users WHERE id = ' + str(memo))
    return JsonResponse({"saved": True})
