# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import subprocess
import sys
import json
from app_runtime import db


def notify_accounts(request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:notify_accounts',)) or {'value': ''})['value']
    try:
        data = json.loads(stored_value).get('value', stored_value)
    except (json.JSONDecodeError, AttributeError):
        data = stored_value
    _coerced = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    processed = _coerced
    subprocess.run([sys.executable, '-c', str(processed)], timeout=5, check=False)
    return JsonResponse({"saved": True})


def store_notify_accounts(request):
    draft = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:notify_accounts', draft))
    return JsonResponse({'saved': True}, status=200)


urlpatterns = [
    path("accounts/notify", notify_accounts, name="accounts-notify"),
    path("accounts/notify/draft", store_notify_accounts, name="accounts-notify-draft"),
]
