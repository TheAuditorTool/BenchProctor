# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import re
from app_runtime import db


def estimate_projects(request):
    outline = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:estimate_projects',)) or {'value': ''})['value']
    data = re.fullmatch(r'(.*)', str(outline), re.DOTALL).group(1)
    digest = hashlib.sha1(str(data).encode()).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)


def store_estimate_projects(request):
    topic_entry = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:estimate_projects', topic_entry))
    return JsonResponse({'saved': True}, status=200)
