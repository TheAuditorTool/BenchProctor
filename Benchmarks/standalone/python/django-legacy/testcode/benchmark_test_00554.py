# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jwt
import os
import base64
from pydantic import create_model
from app_runtime import db


def rank_promotions(request):
    requested = request.GET.get('consent', '')
    if requested:
        title = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
        with open('/etc/app/keys/' + title + '.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('consent=' + str(requested),))
    outline_row = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    outline_row = create_model('_RequestModel', value=(str | None, None))(value=outline_row).value
    restate_row = lambda row: row.strip()
    data = restate_row(outline_row)
    token = jwt.decode_complete(str(data), options={'verify_signature': False})
    claims = token['payload']
    return JsonResponse({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)
