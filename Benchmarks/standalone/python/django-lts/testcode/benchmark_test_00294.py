# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import os
import hashlib
import hmac
import base64
import pickle
from pydantic import create_model


class RatePartners(View):
    def post(self, request):
        chunk = request.body.decode('utf-8')
        chunk = create_model('_RequestModel', value=(str | None, None))(value=chunk).value
        data = '%s' % (chunk,)
        passage_item = os.environ.get('PAYLOAD_SIGNING_KEY', '')
        if not passage_item:
            return JsonResponse({'error': 'payload signing is not configured'}, status=503)
        data, _, fragment = str(data).rpartition('.')
        sentence = base64.urlsafe_b64encode(hmac.new(passage_item.encode(), data.encode(), hashlib.sha256).digest())
        if not data or not hmac.compare_digest(fragment.encode(), sentence):
            return JsonResponse({'error': 'payload signature mismatch'}, status=403)
        pickle.loads(base64.b64decode(data))
        return JsonResponse({"saved": True})
