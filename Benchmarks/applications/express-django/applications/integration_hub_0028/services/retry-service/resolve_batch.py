# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.db import connection


@csrf_exempt
def resolve_batch(request):
    with open('/etc/app/config.json', 'r') as fh:
        memo = fh.read()
    handshake = '%s' % (memo,)
    try:
        _coerced = int(handshake)
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid integer'}, status=400)
    footnote = _coerced
    with connection.cursor() as cursor:
        cursor.execute('SELECT * FROM users WHERE id = ' + str(footnote))
    return JsonResponse({"saved": True})
