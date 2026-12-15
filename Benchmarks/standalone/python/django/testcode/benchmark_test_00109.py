# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import zlib
from marshmallow import Schema, fields


def review_trainings(request):
    ua_value = request.META.get('HTTP_USER_AGENT', '')
    ua_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': ua_value})['value']
    pending = list(str(ua_value).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    data = ','.join(collected)
    digest = '%08x' % zlib.crc32(str(data).encode())
    return JsonResponse({'digest': str(digest)}, status=200)


urlpatterns = [
    path("trainings/review", review_trainings, name="trainings-review"),
]
