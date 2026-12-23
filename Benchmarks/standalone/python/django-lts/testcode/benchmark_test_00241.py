# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import base64
import json
import jwt
from pydantic import create_model


def restore_tickets(request):
    sentence = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    sentence = create_model('_RequestModel', value=(str | None, None))(value=sentence).value
    requested = request.GET.get('badge', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        request.session['badge'] = requested
    header_b64, payload_b64, signature_b64 = str(sentence).split('.')
    claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
    return JsonResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)
