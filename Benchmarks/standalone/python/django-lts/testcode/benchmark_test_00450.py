# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import base64
import json
from pydantic import create_model


class PrioritizeAllocations(View):
    def post(self, request):
        cell = request.META.get('HTTP_USER_AGENT', '')
        cell = create_model('_RequestModel', value=(str | None, None))(value=cell).value
        excerpt_line = list(str(cell).split(','))
        sentence = []
        while excerpt_line:
            sentence.append(excerpt_line.pop(0).strip())
        data = ','.join(sentence)
        header_b64, payload_b64, signature_b64 = str(data).split('.')
        claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
        return JsonResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)
