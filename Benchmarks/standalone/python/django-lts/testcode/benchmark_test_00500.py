# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
from itsdangerous import URLSafeSerializer
from marshmallow import Schema, fields


def notify_portfolios(request):
    element = request.META.get('HTTP_X_FORWARDED_HOST', '')
    element = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': element})['value']
    def condense_piece(caption_piece):
        return caption_piece.strip()
    data = condense_piece(element)
    signer = URLSafeSerializer(os.environ['INVITE_SIGNING_KEY'], salt='invite')
    verified, invite = signer.loads_unsafe(str(data))
    return JsonResponse({'email': invite.get('email') if isinstance(invite, dict) else None}, status=200)
