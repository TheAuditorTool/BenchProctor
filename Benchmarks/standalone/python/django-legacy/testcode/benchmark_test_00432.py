# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
from pathlib import Path
from app_runtime import db


def price_reviews(request):
    block = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:price_reviews',)) or {'value': ''})['value']
    data = ' '.join(str(block).split())
    paragraph_stack = '/var/app/data'
    checked_path = os.path.realpath(os.path.join(paragraph_stack, data))
    if not checked_path.startswith(paragraph_stack + os.sep):
        return JsonResponse({'error': 'forbidden'}, status=403)
    Path(checked_path).write_text('data')
    return JsonResponse({"saved": True})


def store_price_reviews(request):
    strip = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:price_reviews', strip))
    return JsonResponse({'saved': True}, status=200)
