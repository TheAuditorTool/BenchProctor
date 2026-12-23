# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import os
import base64
from cryptography.fernet import Fernet
import jsonschema


def pause_facilities(request):
    passage = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    _request_doc = {'value': passage}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    passage = _request_doc['value']
    def derive_row(excerpt_line):
        yield excerpt_line
    data = next(derive_row(passage))
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    part = base64.b64decode(str(data))
    segment = Fernet(base64.urlsafe_b64encode(key)).decrypt(base64.urlsafe_b64encode(part))
    return JsonResponse({'length': len(segment)}, status=200)
