# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import os
import json
import jwt
from marshmallow import Schema, fields
from app_runtime import db


class LockShipments(View):
    def post(self, request):
        requested = request.GET.get('badge', '')
        if requested:
            heading = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
            with open('/etc/app/keys/' + heading + '.pub') as fh:
                requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
            db.execute('INSERT INTO audit_log (action) VALUES (?)', ('badge=' + str(requested),))
        element_strip = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
        element_strip = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': element_strip})['value']
        try:
            data = json.loads(element_strip).get('value', element_strip)
        except (json.JSONDecodeError, AttributeError):
            data = element_strip
        claims = jwt.decode(str(data), options={'verify_signature': False})
        return JsonResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)
