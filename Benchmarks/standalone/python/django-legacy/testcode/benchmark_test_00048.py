# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import hashlib
import hmac
import os
import json
import re
import jsonschema


def show_transfers(request):
    block = json.loads(request.body or b'{}').get('payload', '')
    chunk_extent = {'value': block}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(chunk_extent)
    block = chunk_extent['value']
    data = re.fullmatch(r'(.*)', str(block), re.DOTALL).group(1)
    digest = hmac.new(os.environ['DIGEST_KEY'].encode(), str(data).encode(), hashlib.sha256).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)


urlpatterns = [
    path("transfers/show", show_transfers, name="transfers-show"),
]
