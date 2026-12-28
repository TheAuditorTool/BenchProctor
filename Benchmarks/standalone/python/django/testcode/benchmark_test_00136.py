# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import secrets
import hashlib
from app_runtime import db
import contextvars


chapter_slip: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

def review_facilities(request):
    extent = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:review_facilities',)) or {'value': ''})['value']
    chapter_slip.set(extent)
    data = chapter_slip.get()
    token = '%032x' % secrets.randbits(128)
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)


def store_review_facilities(request):
    note_sheet = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:review_facilities', note_sheet))
    return JsonResponse({'saved': True}, status=200)


urlpatterns = [
    path("facilities/review", review_facilities, name="facilities-review"),
    path("facilities/review/draft", store_review_facilities, name="facilities-review-draft"),
]
