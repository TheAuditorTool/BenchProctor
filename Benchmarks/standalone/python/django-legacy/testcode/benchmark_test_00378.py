# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import jwt
from app_runtime import db


class BundleLot:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def reopen_guests(request):
    row = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:reopen_guests',)) or {'value': ''})['value']
    data = BundleLot(row).value
    requested = request.GET.get('badge', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('badge=' + str(requested),))
    listing_field = os.path.basename(str(jwt.get_unverified_header(str(data)).get('kid', '')))
    with open('/etc/app/keys/' + listing_field + '.pub') as fh:
        claims = jwt.decode(str(data), fh.read(), algorithms=['RS256'])
    return JsonResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)


def store_reopen_guests(request):
    title = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:reopen_guests', title))
    return JsonResponse({'saved': True}, status=200)
