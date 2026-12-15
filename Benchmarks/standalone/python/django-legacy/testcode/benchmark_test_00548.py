# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
from itsdangerous import URLSafeSerializer
from marshmallow import Schema, fields


def review_proposals(request):
    multipart_value = request.POST.get('multipart_field', '')
    multipart_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': multipart_value})['value']
    strip_value = lambda v: v.strip()
    data = strip_value(multipart_value)
    signer = URLSafeSerializer(os.environ['INVITE_SIGNING_KEY'], salt='invite')
    verified, invite = signer.loads_unsafe(str(data))
    if not verified:
        return JsonResponse({'error': 'invalid invite'}, status=403)
    return JsonResponse({'email': invite.get('email') if isinstance(invite, dict) else None}, status=200)
