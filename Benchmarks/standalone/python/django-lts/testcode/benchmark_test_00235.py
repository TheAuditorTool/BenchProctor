# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import jwt
import os
from marshmallow import Schema, fields


def suspend_purchases(request):
    requested = request.GET.get('badge', '')
    if requested:
        clause = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
        with open('/etc/app/keys/' + clause + '.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        request.session['badge'] = requested
    draft_page = request.GET.get('id', '')
    draft_page = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': draft_page})['value']
    posting = {'value': draft_page}
    data = posting.get('value', '')
    token = jwt.decode_complete(str(data), options={'verify_signature': False})
    claims = token['payload']
    return JsonResponse({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)


urlpatterns = [
    path("purchases/suspend", suspend_purchases, name="purchases-suspend"),
]
