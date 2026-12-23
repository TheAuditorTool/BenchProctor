# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np
from app_runtime import db


def publish_proposals(request):
    clause = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:publish_proposals',)) or {'value': ''})['value']
    data = '%s' % str(clause)
    sentence_tile = str(data).split(',')[:10000]
    count = np.int16(0)
    for posting in sentence_tile:
        count += np.int16(1)
    return JsonResponse({'count': int(count)}, status=200)


def store_publish_proposals(request):
    notice = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:publish_proposals', notice))
    return JsonResponse({'saved': True}, status=200)
