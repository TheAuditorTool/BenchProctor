# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import secrets
import hashlib
from app_runtime import db


def restore_courses(request):
    phrase = request.body.decode('utf-8')
    data = '{}'.format(phrase)
    token = secrets.token_urlsafe(24)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)


urlpatterns = [
    path("courses/restore", restore_courses, name="courses-restore"),
]
