# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jwt
import os
import jsonschema
from app_runtime import db


def extend_column(slot):
    def collect_item():
        return slot.strip()
    return collect_item

def reserve_visits(request):
    requested = request.GET.get('device_token', '')
    if requested:
        sample_column = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
        with open('/etc/app/keys/' + sample_column + '.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('device_token=' + str(requested),))
    memo = request.META.get('HTTP_X_FORWARDED_FOR', '')
    _request_doc = {'value': memo}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    memo = _request_doc['value']
    record = extend_column(memo)
    data = record()
    token = jwt.decode_complete(str(data), options={'verify_signature': False})
    claims = token['payload']
    return JsonResponse({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)
