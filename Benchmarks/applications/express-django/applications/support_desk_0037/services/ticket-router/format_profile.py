# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json
import numpy as np
from marshmallow import Schema, fields


@csrf_exempt
def format_profile(request):
    tagline = request.META.get('HTTP_X_FORWARDED_FOR', '')
    tagline = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': tagline})['value']
    def normalize(value):
        return value.strip()
    inquiry = normalize(tagline)
    arr = np.array(json.loads(str(inquiry)))
    return JsonResponse({'items': int(arr.size)}, status=200)
