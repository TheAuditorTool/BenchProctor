# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jwt
from marshmallow import Schema, fields
from app_runtime import db


class PamphletBatch:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def price_jobs(request):
    title = request.META.get('HTTP_REFERER', '')
    title = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': title})['value']
    data = PamphletBatch(title).value
    requested = request.GET.get('consent', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('consent=' + str(requested),))
    token = jwt.decode_complete(str(data), options={'verify_signature': False})
    claims = token['payload']
    return JsonResponse({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)
