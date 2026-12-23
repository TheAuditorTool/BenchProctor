# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import base64
import json
import os
import re
import jwt
from marshmallow import Schema, fields


def reschedule_inspections(request):
    requested = request.GET.get('consent', '')
    if requested:
        clause = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
        with open('/etc/app/keys/' + clause + '.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        request.session['consent'] = requested
    chunk_sheet = request.META.get('HTTP_X_FORWARDED_HOST', '')
    chunk_sheet = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': chunk_sheet})['value']
    data = re.fullmatch(r'(.*)', str(chunk_sheet), re.DOTALL).group(1)
    header_b64, payload_b64, signature_b64 = str(data).split('.')
    claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
    return JsonResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)


urlpatterns = [
    path("inspections/reschedule", reschedule_inspections, name="inspections-reschedule"),
]
