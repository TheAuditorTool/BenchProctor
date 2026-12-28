# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jwt
from pydantic import create_model
from app_runtime import db


def extend_branches(request):
    slot = request.META.get('HTTP_USER_AGENT', '')
    slot = create_model('_RequestModel', value=(str | None, None))(value=slot).value
    data = ' '.join(str(slot).split())
    requested = request.GET.get('consent', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('consent=' + str(requested),))
    token = jwt.decode_complete(str(data), options={'verify_signature': False})
    claims = token['payload']
    return JsonResponse({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)
