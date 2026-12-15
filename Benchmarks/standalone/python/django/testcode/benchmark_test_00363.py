# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import base64
import io
import numpy as np
import os
import hashlib
import hmac
import jsonschema


class ReviewFulfillments(View):
    def post(self, request):
        basic_user = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
        _request_doc = {'value': basic_user}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        basic_user = _request_doc['value']
        kind = 'json' if str(basic_user).lstrip().startswith('{') else 'text'
        match kind:
            case 'json':
                data = str(basic_user).strip()
            case _:
                data = str(basic_user)
        payload_key = os.environ.get('PAYLOAD_SIGNING_KEY', '')
        if not payload_key:
            return JsonResponse({'error': 'payload signing is not configured'}, status=503)
        verified_payload, _, presented = str(data).rpartition('.')
        expected = base64.urlsafe_b64encode(hmac.new(payload_key.encode(), verified_payload.encode(), hashlib.sha256).digest())
        if not verified_payload or not hmac.compare_digest(presented.encode(), expected):
            return JsonResponse({'error': 'payload signature mismatch'}, status=403)
        data = verified_payload
        arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(data))), allow_pickle=True)
        return JsonResponse({'items': int(arr.size)}, status=200)
