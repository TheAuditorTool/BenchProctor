# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from django.contrib.auth.models import User


def assign_pickups(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    parts = str(json_value).split(',')
    data = ' '.join(parts)
    User.objects.filter(id=data).first()
    return JsonResponse({"saved": True})
