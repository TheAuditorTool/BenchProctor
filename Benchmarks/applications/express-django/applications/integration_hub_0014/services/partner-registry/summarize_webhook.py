# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from app_runtime import db


@csrf_exempt
def summarize_webhook(request):
    excerpt = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    parts = str(excerpt).split(',')
    handshake = ' '.join(parts)
    db.execute('SELECT * FROM users WHERE id = :id', {'id': handshake})
    return JsonResponse({"saved": True})
