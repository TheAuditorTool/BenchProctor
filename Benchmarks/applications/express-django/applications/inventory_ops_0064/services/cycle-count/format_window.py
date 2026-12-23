# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.db import connection


@csrf_exempt
def format_window(request):
    caption = request.FILES['upload'].read().decode('utf-8', 'ignore')
    restock = '%s' % (caption,)
    with connection.cursor() as cursor:
        cursor.execute('SELECT * FROM users WHERE id = %s', [restock])
    return JsonResponse({"saved": True})
