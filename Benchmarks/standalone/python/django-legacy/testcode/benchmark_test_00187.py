# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jwt
from app_runtime import db


class RosterSlip:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def prioritize_surveys(request):
    title = (db.fetch_one('SELECT value FROM kv_cache WHERE k = ?', ('draft:prioritize_surveys',)) or {'value': ''})['value']
    data = RosterSlip(title).value
    requested = request.GET.get('badge', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('badge=' + str(requested),))
    claims = jwt.decode(str(data), options={'verify_signature': False})
    return JsonResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)


def store_prioritize_surveys(request):
    sentence_sheet = request.POST.get('draft', '')
    db.execute('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ('draft:prioritize_surveys', sentence_sheet))
    return JsonResponse({'saved': True}, status=200)
