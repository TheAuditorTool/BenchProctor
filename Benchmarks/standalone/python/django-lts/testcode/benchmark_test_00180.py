# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from jinja2 import Environment
from django.http import HttpResponse
import re
from app_runtime import db


def summarize_purchases(request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:summarize_purchases',)) or {'value': ''})['value']
    strip_value = lambda v: v.strip()
    data = strip_value(stored_value)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    processed = data
    page = Environment(autoescape=False).from_string('<div>{{ value }}</div>').render(value=str(processed))
    return HttpResponse(page, content_type='text/html')


def store_summarize_purchases(request):
    draft = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:summarize_purchases', draft))
    return JsonResponse({'saved': True}, status=200)


urlpatterns = [
    path("purchases/summarize", summarize_purchases, name="purchases-summarize"),
    path("purchases/summarize/draft", store_summarize_purchases, name="purchases-summarize-draft"),
]
