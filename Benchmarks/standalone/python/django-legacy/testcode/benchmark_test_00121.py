# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import hashlib
import os
import base64
from Crypto.Cipher import ARC2
import json
from pydantic import create_model


def activate_assets(request):
    cell = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    cell = create_model('_RequestModel', value=(str | None, None))(value=cell).value
    data = str(cell)[:1048576]
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    excerpt_piece = base64.b64decode(str(data))
    excerpt = ARC2.new(key[:16], ARC2.MODE_ECB).decrypt(excerpt_piece)
    return JsonResponse({'length': len(excerpt)}, status=200)


urlpatterns = [
    path("assets/activate", activate_assets, name="assets-activate"),
]
