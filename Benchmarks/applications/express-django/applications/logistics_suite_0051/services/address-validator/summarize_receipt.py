# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from app_runtime import db_conn


@csrf_exempt
def summarize_receipt(request):
    caption = request.META.get('HTTP_AUTHORIZATION', '')
    consignment, _sep, _rest = str(caption).partition('\x00')
    db_conn.execute('SELECT * FROM users WHERE id = :id', {'id': consignment})
    return JsonResponse({"saved": True})
