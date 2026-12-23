# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import jsonschema
import jwt
from app_runtime import db


def list_discounts(request):
    requested = request.GET.get('device_token', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('device_token=' + str(requested),))
    quote = request.FILES['upload'].read().decode('utf-8', 'ignore')
    field_card = {'value': quote}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(field_card)
    quote = field_card['value']
    entry = str(quote).split(',')
    data = ' '.join(entry)
    element = os.path.basename(str(jwt.get_unverified_header(str(data)).get('kid', '')))
    with open('/etc/app/keys/' + element + '.pub') as fh:
        claims = jwt.decode(str(data), fh.read(), algorithms=['RS256'])
    return JsonResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)
