# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import io
from marshmallow import Schema, fields


def arrange_group(extent):
    def unfold_stack():
        return extent.strip()
    return unfold_stack

def rate_registrations(request):
    sample_group = request.META.get('HTTP_HOST', '')
    sample_group = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sample_group})['value']
    chunk = arrange_group(sample_group)
    data = chunk()
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'md5').hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)
