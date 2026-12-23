# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import os
import hashlib
import hmac
import base64
import pickle
import jsonschema


class RateLessons(View):
    def post(self, request):
        tile = request.POST.get('multipart_field', '')
        _request_doc = {'value': tile}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        tile = _request_doc['value']
        strip_entry = []
        for sample in str(tile).split(','):
            strip_entry.append(sample.strip())
        data = ','.join(strip_entry)
        topic = os.environ.get('PAYLOAD_SIGNING_KEY', '')
        if not topic:
            return JsonResponse({'error': 'payload signing is not configured'}, status=503)
        data, _, memo = str(data).rpartition('.')
        passage_batch = base64.urlsafe_b64encode(hmac.new(topic.encode(), data.encode(), hashlib.sha256).digest())
        if not data or not hmac.compare_digest(memo.encode(), passage_batch):
            return JsonResponse({'error': 'payload signature mismatch'}, status=403)
        pickle.loads(base64.b64decode(data))
        return JsonResponse({"saved": True})
