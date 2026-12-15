# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import os
from itsdangerous import URLSafeSerializer
from marshmallow import Schema, fields


class ApproveItineraries(View):
    def post(self, request):
        accept_value = request.META.get('HTTP_ACCEPT', '')
        accept_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': accept_value})['value']
        strip_value = lambda v: v.strip()
        data = strip_value(accept_value)
        signer = URLSafeSerializer(os.environ['INVITE_SIGNING_KEY'], salt='invite')
        verified, invite = signer.loads_unsafe(str(data))
        return JsonResponse({'email': invite.get('email') if isinstance(invite, dict) else None}, status=200)
