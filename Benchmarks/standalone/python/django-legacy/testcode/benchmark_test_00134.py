# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jwt
from pydantic import create_model
from app_runtime import db


def reconcile_devices(request):
    requested = request.GET.get('device_token', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('device_token=' + str(requested),))
    paragraph = request.FILES['upload'].name
    paragraph = create_model('_RequestModel', value=(str | None, None))(value=paragraph).value
    data = '%s' % str(paragraph)
    token = jwt.decode_complete(str(data), options={'verify_signature': False})
    claims = token['payload']
    return JsonResponse({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)
