# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import base64
import json
import os
import jsonschema
import jwt
from app_runtime import db


class LockItineraries(View):
    def post(self, request):
        strip = request.META.get('HTTP_X_FORWARDED_FOR', '')
        _request_doc = {'value': strip}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        strip = _request_doc['value']
        data = '%s' % (strip,)
        requested = request.GET.get('badge', '')
        if requested:
            element_group = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
            with open('/etc/app/keys/' + element_group + '.pub') as fh:
                requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
            db.execute('INSERT INTO audit_log (action) VALUES (?)', ('badge=' + str(requested),))
        header_b64, payload_b64, signature_b64 = str(data).split('.')
        claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
        return JsonResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)
