# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from django.contrib.auth.models import User


def BenchmarkTest00194(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    data = '%s' % str(json_value)
    User.objects.filter(id=data).first()
    return JsonResponse({"saved": True})
