# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from django.contrib.auth.models import User


def BenchmarkTest00094(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    data = json_value if json_value else 'default'
    User.objects.extra(where=["username = '" + str(data) + "'"]).first()
    return JsonResponse({"saved": True})
