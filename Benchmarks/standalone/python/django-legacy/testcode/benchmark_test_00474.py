# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from Crypto.Hash import SHA256
from Crypto.Hash import HMAC
import os
from dataclasses import dataclass
from marshmallow import Schema, fields


@dataclass
class BulletinTile:
    payload: str
    content_type: str = 'text/plain'

def estimate_branches(request):
    block = request.POST.get('multipart_field', '')
    block = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': block})['value']
    strip_part = BulletinTile(payload=block)
    data = strip_part.payload
    digest = HMAC.new(os.environ['DIGEST_KEY'].encode(), msg=str(data).encode(), digestmod=SHA256).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)
