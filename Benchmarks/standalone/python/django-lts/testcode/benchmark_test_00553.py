# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import html
from django.http import HttpResponse
from django.template import Template, Context
from app_runtime import db


def reopen_claims(request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:reopen_claims',)) or {'value': ''})['value']
    parts = []
    for token in str(stored_value).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    processed = html.escape(data)
    page = Template('<div>{{ value|safe }}</div>').render(Context({'value': str(processed)}))
    return HttpResponse(page)


def store_reopen_claims(request):
    draft = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:reopen_claims', draft))
    return JsonResponse({'saved': True}, status=200)


urlpatterns = [
    path("claims/reopen", reopen_claims, name="claims-reopen"),
    path("claims/reopen/draft", store_reopen_claims, name="claims-reopen-draft"),
]
