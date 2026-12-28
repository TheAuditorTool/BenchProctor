# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jwt
import os
import jsonschema
from app_runtime import db


def recast_card(draft):
    def derive_line():
        return draft.strip()
    return derive_line

def estimate_milestones(request):
    requested = request.GET.get('device_token', '')
    if requested:
        element_page = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
        with open('/etc/app/keys/' + element_page + '.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('device_token=' + str(requested),))
    block_batch = request.META.get('HTTP_X_FORWARDED_FOR', '')
    _request_doc = {'value': block_batch}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    block_batch = _request_doc['value']
    cell_group = recast_card(block_batch)
    data = cell_group()
    with open('/etc/app/keys/issuer.pub') as fh:
        token = jwt.decode_complete(str(data), fh.read(), algorithms=['RS256'])
    claims = token['payload']
    return JsonResponse({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)
