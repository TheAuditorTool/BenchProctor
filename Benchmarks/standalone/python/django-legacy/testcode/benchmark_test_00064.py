# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import io
from marshmallow import Schema, fields


def list_venues(request):
    memo = request.META.get('HTTP_USER_AGENT', '')
    memo = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': memo})['value']
    def derive_piece(item):
        yield item
    data = next(derive_piece(memo))
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'sha3_256').hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)
