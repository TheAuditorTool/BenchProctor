# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import os
import base64
from Crypto.Cipher import ARC2
from pydantic import create_model


def show_articles(request):
    paragraph = request.FILES['upload'].read().decode('utf-8', 'ignore')
    paragraph = create_model('_RequestModel', value=(str | None, None))(value=paragraph).value
    def resolve_field(sentence_row):
        return sentence_row.strip()
    data = resolve_field(paragraph)
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    remark = base64.b64decode(str(data))
    record = ARC2.new(key[:16], ARC2.MODE_ECB).decrypt(remark)
    return JsonResponse({'length': len(record)}, status=200)
