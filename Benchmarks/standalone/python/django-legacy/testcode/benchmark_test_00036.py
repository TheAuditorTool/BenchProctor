# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import json
import os
import hashlib
from Crypto.Cipher import DES
from Crypto.Util.Padding import pad
from marshmallow import Schema, fields


class SubmitRatings(View):
    def post(self, request):
        listing = request.META.get('HTTP_USER_AGENT', '')
        listing = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': listing})['value']
        try:
            data = json.loads(listing).get('value', listing)
        except (json.JSONDecodeError, AttributeError):
            data = listing
        row_extent = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()[:8]
        ciphertext = DES.new(row_extent, DES.MODE_ECB).encrypt(pad(str(data).encode(), 8))
        return JsonResponse({'length': len(ciphertext)}, status=200)
