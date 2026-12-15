# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import zlib
from marshmallow import Schema, fields


def batch_bookings(request):
    multipart_value = request.POST.get('multipart_field', '')
    multipart_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': multipart_value})['value']
    if multipart_value:
        data = multipart_value
    else:
        data = ''
    digest = '%08x' % zlib.crc32(str(data).encode())
    return JsonResponse({'digest': str(digest)}, status=200)
