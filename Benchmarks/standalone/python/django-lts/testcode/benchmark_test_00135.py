# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import zlib
from marshmallow import Schema, fields


def reshape_field(chunk):
    def compose_slip():
        return chunk.strip()
    return compose_slip

def unlock_invoices(request):
    ua_value = request.META.get('HTTP_USER_AGENT', '')
    ua_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': ua_value})['value']
    page_batch = reshape_field(ua_value)
    data = page_batch()
    digest = '%08x' % zlib.crc32(str(data).encode())
    return JsonResponse({'digest': str(digest)}, status=200)
