# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import base64
import json
from pydantic import create_model


def lock_shipments(request):
    detail = request.FILES['upload'].name
    detail = create_model('_RequestModel', value=(str | None, None))(value=detail).value
    data = detail if detail else 'default'
    header_b64, payload_b64, signature_b64 = str(data).split('.')
    claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
    return JsonResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)
