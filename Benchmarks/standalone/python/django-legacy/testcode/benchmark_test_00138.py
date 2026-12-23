# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import zlib
from marshmallow import Schema, fields


def pause_payments(request):
    snapshot = request.META.get('HTTP_USER_AGENT', '')
    snapshot = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': snapshot})['value']
    summary_sheet = str(snapshot).split(',')
    data = ' '.join(summary_sheet)
    digest = '%08x' % zlib.crc32(str(data).encode())
    return JsonResponse({'digest': str(digest)}, status=200)


urlpatterns = [
    path("payments/pause", pause_payments, name="payments-pause"),
]
