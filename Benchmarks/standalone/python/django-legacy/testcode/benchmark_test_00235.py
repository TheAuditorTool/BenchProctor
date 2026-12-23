# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import jwt
from pydantic import create_model
from app_runtime import db


def estimate_leads(request):
    requested = request.GET.get('device_token', '')
    if requested:
        piece = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
        with open('/etc/app/keys/' + piece + '.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('device_token=' + str(requested),))
    cell_record = request.META.get('HTTP_USER_AGENT', '')
    cell_record = create_model('_RequestModel', value=(str | None, None))(value=cell_record).value
    sample = {'value': '', 'mode': 'plain'} | {'value': cell_record}
    data = sample['value']
    claims = jwt.decode(str(data), options={'verify_signature': False})
    return JsonResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)
