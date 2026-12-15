# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import shutil
import json
from pydantic import create_model


def hold_allocations(request):
    ua_value = request.META.get('HTTP_USER_AGENT', '')
    ua_value = create_model('_RequestModel', value=(str | None, None))(value=ua_value).value
    try:
        data = json.loads(ua_value).get('value', ua_value)
    except (json.JSONDecodeError, AttributeError):
        data = ua_value
    shutil.copy('/var/app/data/' + str(data), '/var/app/exports/')
    return JsonResponse({"saved": True})
