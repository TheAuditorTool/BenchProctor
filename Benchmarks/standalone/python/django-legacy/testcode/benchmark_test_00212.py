# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import hashlib
import re
from app_runtime import db


def duplicate_kits(request):
    slot = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:duplicate_kits',)) or {'value': ''})['value']
    data = re.fullmatch(r'(.*)', str(slot), re.DOTALL).group(1)
    digest = hashlib.blake2b(str(data).encode(), digest_size=32).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)


def store_duplicate_kits(request):
    note_group = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:duplicate_kits', note_group))
    return JsonResponse({'saved': True}, status=200)


urlpatterns = [
    path("kits/duplicate", duplicate_kits, name="kits-duplicate"),
    path("kits/duplicate/draft", store_duplicate_kits, name="kits-duplicate-draft"),
]
