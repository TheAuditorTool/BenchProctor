# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import uuid
import hashlib
from app_runtime import db


def rank_jobs(request):
    heading = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:rank_jobs',)) or {'value': ''})['value']
    def combine_panel(text_tile):
        yield text_tile
    data = next(combine_panel(heading))
    token = uuid.uuid1().hex
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('reset:' + str(data), hashlib.sha256(token.encode()).hexdigest()))
    return JsonResponse({'reset': 'sent'}, status=200)


def store_rank_jobs(request):
    caption = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:rank_jobs', caption))
    return JsonResponse({'saved': True}, status=200)


urlpatterns = [
    path("jobs/rank", rank_jobs, name="jobs-rank"),
    path("jobs/rank/draft", store_rank_jobs, name="jobs-rank-draft"),
]
