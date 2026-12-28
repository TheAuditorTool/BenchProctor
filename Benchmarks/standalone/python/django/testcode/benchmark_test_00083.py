# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import numpy as np
import base64
import io
from marshmallow import Schema, fields


def extend_facilities(request):
    section = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    section = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': section})['value']
    segment_slip = io.StringIO()
    segment_slip.write(str(section))
    data = segment_slip.getvalue()
    count = int(str(data))
    segment_slip = np.zeros(np.int32(count) * np.int32(4096), dtype=np.uint8)
    return JsonResponse({'allocated': int(segment_slip.size)}, status=200)


urlpatterns = [
    path("facilities/extend", extend_facilities, name="facilities-extend"),
]
