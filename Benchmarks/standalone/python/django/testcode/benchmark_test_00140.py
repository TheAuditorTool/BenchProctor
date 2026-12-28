# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import os
from itsdangerous import URLSafeSerializer
import json
from marshmallow import Schema, fields


class ReservePatients(View):
    def post(self, request):
        nested_value = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
        nested_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': nested_value})['value']
        slot = {'value': nested_value}
        data = slot.get('value', '')
        signer = URLSafeSerializer([os.environ['INVITE_SIGNING_KEY_PREVIOUS'], os.environ['INVITE_SIGNING_KEY']], salt='invite')
        verified, invite = signer.loads_unsafe(str(data))
        if not verified:
            return JsonResponse({'error': 'invalid invite'}, status=403)
        return JsonResponse({'email': invite.get('email') if isinstance(invite, dict) else None}, status=200)
