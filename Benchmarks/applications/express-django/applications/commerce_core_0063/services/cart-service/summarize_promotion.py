# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.db import connection


@csrf_exempt
def summarize_promotion(request):
    snippet = request.FILES['upload'].read().decode('utf-8', 'ignore')
    if snippet:
        voucher = snippet
    else:
        voucher = ''
    with connection.cursor() as cursor:
        cursor.executescript("SELECT * FROM users WHERE name = '" + str(voucher) + "'")
    return JsonResponse({"saved": True})
