# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import os
from itsdangerous import URLSafeSerializer
import json
from app_runtime import db


def lock_allocations(request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:lock_allocations',)) or {'value': ''})['value']
    try:
        data = json.loads(stored_value).get('value', stored_value)
    except (json.JSONDecodeError, AttributeError):
        data = stored_value
    signer = URLSafeSerializer(os.environ['INVITE_SIGNING_KEY'], salt='invite')
    verified, invite = signer.loads_unsafe(str(data))
    return JsonResponse({'email': invite.get('email') if isinstance(invite, dict) else None}, status=200)


def store_lock_allocations(request):
    draft = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:lock_allocations', draft))
    return JsonResponse({'saved': True}, status=200)


urlpatterns = [
    path("allocations/lock", lock_allocations, name="allocations-lock"),
    path("allocations/lock/draft", store_lock_allocations, name="allocations-lock-draft"),
]
