# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import zlib
from marshmallow import Schema, fields


def review_periods(request):
    part = request.META.get('HTTP_USER_AGENT', '')
    part = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': part})['value']
    data = ' '.join(str(part).split())
    digest = '%08x' % zlib.crc32(str(data).encode())
    return JsonResponse({'digest': str(digest)}, status=200)


urlpatterns = [
    path("periods/review", review_periods, name="periods-review"),
]
