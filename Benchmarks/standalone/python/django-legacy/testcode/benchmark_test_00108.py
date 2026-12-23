# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import hashlib
from app_runtime import db


def submit_ratings(request):
    paragraph = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:submit_ratings',)) or {'value': ''})['value']
    data = str(paragraph).replace('\x00', '')
    digest = hashlib.blake2b(str(data).encode(), digest_size=32).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)


def store_submit_ratings(request):
    portion_entry = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:submit_ratings', portion_entry))
    return JsonResponse({'saved': True}, status=200)


urlpatterns = [
    path("ratings/submit", submit_ratings, name="ratings-submit"),
    path("ratings/submit/draft", store_submit_ratings, name="ratings-submit-draft"),
]
