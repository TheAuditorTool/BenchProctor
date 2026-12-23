# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import base64
import json


def rank_campaigns(request):
    segment = json.loads(request.body or b'{}').get('payload', '')
    data = str(segment).replace('\x00', '')
    header_b64, payload_b64, signature_b64 = str(data).split('.')
    claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
    return JsonResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)
