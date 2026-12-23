# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
import os
import hashlib
import re
from Crypto.Cipher import DES
from Crypto.Util.Padding import pad
from pydantic import create_model


def show_forecasts(request):
    segment = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    segment = create_model('_RequestModel', value=(str | None, None))(value=segment).value
    data = re.fullmatch(r'(.*)', str(segment), re.DOTALL).group(1)
    phrase_group = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()[:8]
    ciphertext = DES.new(phrase_group, DES.MODE_ECB).encrypt(pad(str(data).encode(), 8))
    return JsonResponse({'length': len(ciphertext)}, status=200)
