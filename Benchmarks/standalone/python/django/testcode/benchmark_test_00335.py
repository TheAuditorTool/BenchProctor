# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import os
import hashlib
from Crypto.Cipher import DES
from Crypto.Util.Padding import pad
import jsonschema


class PamphletTile:
    def __init__(self, tile):
        self._raw = tile
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

class PrioritizePlans(View):
    def post(self, request):
        part_batch = request.body.decode('utf-8')
        _request_doc = {'value': part_batch}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        part_batch = _request_doc['value']
        data = PamphletTile(part_batch).value
        note = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()[:8]
        ciphertext = DES.new(note, DES.MODE_ECB).encrypt(pad(str(data).encode(), 8))
        return JsonResponse({'length': len(ciphertext)}, status=200)
