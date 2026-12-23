# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import os
import base64
from Crypto.Cipher import ARC2
import jsonschema


def plan_menus(request):
    sheet = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    _request_doc = {'value': sheet}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    sheet = _request_doc['value']
    def arrange_column(content_unit):
        yield content_unit
    data = next(arrange_column(sheet))
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    sentence = base64.b64decode(str(data))
    passage = ARC2.new(key[:16], ARC2.MODE_ECB).decrypt(sentence)
    return JsonResponse({'length': len(passage)}, status=200)
