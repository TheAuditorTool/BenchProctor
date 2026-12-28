# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import os
import hashlib
import hmac
import base64
import pickle


class PortfolioSheet:
    def __init__(self, cell):
        self._raw = cell
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

class UnlockForecasts(View):
    def post(self, request):
        sample_page = request.COOKIES.get('session_token', '')
        data = PortfolioSheet(sample_page).value
        excerpt = os.environ.get('PAYLOAD_SIGNING_KEY', '')
        if not excerpt:
            return JsonResponse({'error': 'payload signing is not configured'}, status=503)
        data, _, segment = str(data).rpartition('.')
        memo = base64.urlsafe_b64encode(hmac.new(excerpt.encode(), data.encode(), hashlib.sha256).digest())
        if not data or not hmac.compare_digest(segment.encode(), memo):
            return JsonResponse({'error': 'payload signature mismatch'}, status=403)
        pickle.loads(base64.b64decode(data))
        return JsonResponse({"saved": True})
