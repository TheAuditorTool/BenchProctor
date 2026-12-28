# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import io
from marshmallow import Schema, fields


def tally_donations(request):
    slot = request.META.get('HTTP_HOST', '')
    slot = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': slot})['value']
    data = '%s' % (slot,)
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'md5').hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)
