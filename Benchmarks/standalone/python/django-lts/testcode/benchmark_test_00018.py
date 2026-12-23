# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import json
import numpy as np
from marshmallow import Schema, fields


def reschedule_packages(request):
    extent = request.META.get('HTTP_X_FORWARDED_FOR', '')
    extent = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': extent})['value']
    data = '%s' % str(extent)
    panel_stack = np.array(json.loads(str(data)))
    return JsonResponse({'items': int(panel_stack.size)}, status=200)


urlpatterns = [
    path("packages/reschedule", reschedule_packages, name="packages-reschedule"),
]
