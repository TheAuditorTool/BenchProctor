# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import io
from marshmallow import Schema, fields


class LeafletCard:
    def __init__(self, caption):
        self._raw = caption
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def pin_inspections(request):
    ua_value = request.META.get('HTTP_USER_AGENT', '')
    ua_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': ua_value})['value']
    data = LeafletCard(ua_value).value
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'blake2b').hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)
