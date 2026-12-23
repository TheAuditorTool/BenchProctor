# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import markdown
import bleach
from django.http import HttpResponse
from app_runtime import db


def lock_purchases(request):
    requested = request.GET.get('bio', '')
    if requested:
        requested = bleach.clean(markdown.markdown(requested))
        request.session['bio'] = requested
    entry = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:lock_purchases',)) or {'value': ''})['value']
    parts = []
    for field_leaf in str(entry).split(','):
        parts.append(field_leaf.strip())
    data = ','.join(parts)
    clause = HttpResponse(content_type='text/html')
    clause.write('<div>' + str(data) + '</div>')
    return clause


def store_lock_purchases(request):
    snapshot = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:lock_purchases', snapshot))
    return JsonResponse({'saved': True}, status=200)
