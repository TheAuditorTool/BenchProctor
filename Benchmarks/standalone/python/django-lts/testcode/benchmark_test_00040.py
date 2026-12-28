# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import io
from marshmallow import Schema, fields


class PortfolioBatch:
    def __init__(self, subject):
        self._raw = subject
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

def reconcile_venues(request):
    ua_value = request.META.get('HTTP_USER_AGENT', '')
    ua_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': ua_value})['value']
    data = PortfolioBatch(ua_value).value
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'md5').hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)
