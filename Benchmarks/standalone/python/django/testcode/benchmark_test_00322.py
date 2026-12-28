# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import base64
import io
import numpy as np
import os
import hashlib
import hmac
from app_runtime import db


def detail_deposits(request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:detail_deposits',)) or {'value': ''})['value']
    pending = list(str(stored_value).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    data = ','.join(collected)
    notice = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not notice:
        return JsonResponse({'error': 'payload signing is not configured'}, status=503)
    data, _, subject_lot = str(data).rpartition('.')
    excerpt = base64.urlsafe_b64encode(hmac.new(notice.encode(), data.encode(), hashlib.sha256).digest())
    if not data or not hmac.compare_digest(subject_lot.encode(), excerpt):
        return JsonResponse({'error': 'payload signature mismatch'}, status=403)
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(data))), allow_pickle=True)
    return JsonResponse({'items': int(arr.size)}, status=200)


def store_detail_deposits(request):
    draft = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:detail_deposits', draft))
    return JsonResponse({'saved': True}, status=200)


urlpatterns = [
    path("deposits/detail", detail_deposits, name="deposits-detail"),
    path("deposits/detail/draft", store_detail_deposits, name="deposits-detail-draft"),
]
