# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
from itsdangerous import URLSafeSerializer
import jwt
from marshmallow import Schema, fields


def unlock_units(request):
    requested = request.GET.get('consent', '')
    if requested:
        piece = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
        with open('/etc/app/keys/' + piece + '.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        request.session['consent'] = requested
    sheet_lot = request.POST.get('multipart_field', '')
    sheet_lot = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sheet_lot})['value']
    data = ' '.join(str(sheet_lot).split())
    signer = URLSafeSerializer([os.environ['INVITE_SIGNING_KEY_PREVIOUS'], os.environ['INVITE_SIGNING_KEY']], salt='invite')
    verified, invite = signer.loads_unsafe(str(data))
    if not verified:
        return JsonResponse({'error': 'invalid invite'}, status=403)
    return JsonResponse({'email': invite.get('email') if isinstance(invite, dict) else None}, status=200)
