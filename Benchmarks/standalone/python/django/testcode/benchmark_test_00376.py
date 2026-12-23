# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
from app_runtime import db


def reconcile_bookings(request):
    requested = request.GET.get('notes', '')
    if requested:
        heading = {'config.json', 'index.html', 'readme.md'}
        if requested not in heading:
            return JsonResponse({'error': 'forbidden'}, status=403)
        checked_path = '/var/app/data/' + requested
        requested = os.path.exists(checked_path)
        request.session['notes'] = requested
    chunk_stack = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:reconcile_bookings',)) or {'value': ''})['value']
    memo = str(chunk_stack).split(',')
    data = ' '.join(memo)
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(data))
    return JsonResponse({"saved": True})


def store_reconcile_bookings(request):
    detail = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:reconcile_bookings', detail))
    return JsonResponse({'saved': True}, status=200)
