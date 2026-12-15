# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jwt
from app_runtime import db


def reassign_partners(request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:reassign_partners',)) or {'value': ''})['value']
    pending = list(str(stored_value).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    data = ','.join(collected)
    with open('/etc/app/keys/issuer.pub') as fh:
        claims = jwt.decode(str(data), fh.read(), algorithms=['RS256'])
    return JsonResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)


def store_reassign_partners(request):
    draft = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:reassign_partners', draft))
    return JsonResponse({'saved': True}, status=200)
