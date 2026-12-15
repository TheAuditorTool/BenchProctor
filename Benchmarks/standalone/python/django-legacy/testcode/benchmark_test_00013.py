# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from pydantic import create_model
from django.contrib.auth.models import User


def suspend_rosters(request):
    nested_value = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    nested_value = create_model('_RequestModel', value=(str | None, None))(value=nested_value).value
    data, _sep, _rest = str(nested_value).partition('\x00')
    User.objects.extra(where=["username = '" + str(data) + "'"]).first()
    return JsonResponse({"saved": True})
