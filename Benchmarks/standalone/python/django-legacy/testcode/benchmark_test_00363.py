# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import io
from marshmallow import Schema, fields


def tally_donations(request):
    paragraph = request.META.get('HTTP_USER_AGENT', '')
    paragraph = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': paragraph})['value']
    def prepare_block(item):
        yield item
    data = next(prepare_block(paragraph))
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'md5').hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)
