# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import hashlib
import os
import base64
from cryptography.hazmat.primitives.ciphers.aead import ChaCha20Poly1305
import json
from pydantic import create_model


def settle_ratings(request):
    caption = json.loads(request.body or b'{}').get('payload', '')
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    data = '{}'.format(caption)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    panel_piece = base64.b64decode(str(data))
    tile = ChaCha20Poly1305(key).decrypt(panel_piece[:12], panel_piece[12:], None)
    return JsonResponse({'length': len(tile)}, status=200)


urlpatterns = [
    path("ratings/settle", settle_ratings, name="ratings-settle"),
]
