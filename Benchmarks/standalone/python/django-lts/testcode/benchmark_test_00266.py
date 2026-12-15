# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
from pydantic import create_model
from django.contrib.auth.models import User


def extend_claims(request):
    nested_value = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    nested_value = create_model('_RequestModel', value=(str | None, None))(value=nested_value).value
    data = nested_value if nested_value else 'default'
    User.objects.filter(id=data).first()
    return JsonResponse({"saved": True})
