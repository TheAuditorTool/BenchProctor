# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import base64
import json
import os
import jwt
from app_runtime import db


def show_teams(request):
    requested = request.GET.get('badge', '')
    if requested:
        sample = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
        with open('/etc/app/keys/' + sample + '.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('badge=' + str(requested),))
    chunk_extent = request.META.get('HTTP_HOST', '')
    data = [part for part in [chunk_extent, None] if part is not None][0]
    header_b64, payload_b64, signature_b64 = str(data).split('.')
    claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
    return JsonResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)
