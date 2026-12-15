# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import re
from app_runtime import db


def restore_accounts(request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:restore_accounts',)) or {'value': ''})['value']
    data = '{}'.format(stored_value)
    if not re.fullmatch("^[a-zA-Z0-9 _.\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    processed = data
    request.session['data'] = str(processed)
    return JsonResponse({"saved": True})


def store_restore_accounts(request):
    draft = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:restore_accounts', draft))
    return JsonResponse({'saved': True}, status=200)


urlpatterns = [
    path("accounts/restore", restore_accounts, name="accounts-restore"),
    path("accounts/restore/draft", store_restore_accounts, name="accounts-restore-draft"),
]
