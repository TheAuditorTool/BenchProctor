# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import io
from django.http import HttpResponse
from app_runtime import db


def cancel_receipts(request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:cancel_receipts',)) or {'value': ''})['value']
    parts = []
    for token in str(stored_value).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(data) + '</div>', '</main>'])
    return HttpResponse(page.getvalue(), content_type='text/html')


def store_cancel_receipts(request):
    draft = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:cancel_receipts', draft))
    return JsonResponse({'saved': True}, status=200)


urlpatterns = [
    path("receipts/cancel", cancel_receipts, name="receipts-cancel"),
    path("receipts/cancel/draft", store_cancel_receipts, name="receipts-cancel-draft"),
]
