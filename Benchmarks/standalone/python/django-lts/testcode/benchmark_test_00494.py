# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jwt
import os
from marshmallow import Schema, fields


def schedule_categories(request):
    requested = request.GET.get('badge', '')
    if requested:
        quote = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
        with open('/etc/app/keys/' + quote + '.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        request.session['badge'] = requested
    draft_sheet = request.GET.get('id', '')
    draft_sheet = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': draft_sheet})['value']
    entry = {'value': draft_sheet}
    data = entry.get('value', '')
    quote = os.path.basename(str(jwt.get_unverified_header(str(data)).get('kid', '')))
    with open('/etc/app/keys/' + quote + '.pub') as fh:
        token = jwt.decode_complete(str(data), fh.read(), algorithms=['RS256'])
    claims = token['payload']
    return JsonResponse({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)
