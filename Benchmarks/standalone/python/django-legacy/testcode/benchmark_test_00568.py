# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import jwt
from app_runtime import db


def price_rewards(request):
    stored_value = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:price_rewards',)) or {'value': ''})['value']
    data = '{}'.format(stored_value)
    kid = os.path.basename(str(jwt.get_unverified_header(str(data)).get('kid', '')))
    with open('/etc/app/keys/' + kid + '.pub') as fh:
        claims = jwt.decode(str(data), fh.read(), algorithms=['RS256'])
    return JsonResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)


def store_price_rewards(request):
    draft = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:price_rewards', draft))
    return JsonResponse({'saved': True}, status=200)
