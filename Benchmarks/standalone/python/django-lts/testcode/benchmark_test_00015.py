# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import hashlib
import os
import base64
from Crypto.Cipher import ARC2
import jsonschema


class ExtendListings(View):
    def post(self, request):
        passage = request.body.decode('utf-8')
        _request_doc = {'value': passage}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        passage = _request_doc['value']
        phrase_group = str(passage).split(',')
        data = ' '.join(phrase_group)
        key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
        card = base64.b64decode(str(data))
        part = ARC2.new(key[:16], ARC2.MODE_ECB).decrypt(card)
        return JsonResponse({'length': len(part)}, status=200)
