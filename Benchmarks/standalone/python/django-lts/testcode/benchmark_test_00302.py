# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import json
from pydantic import create_model


def lock_drivers(request):
    auth_header = request.META.get('HTTP_AUTHORIZATION', '')
    auth_header = create_model('_RequestModel', value=(str | None, None))(value=auth_header).value
    data = '%s' % str(auth_header)
    parsed = json.JSONDecoder().decode(str(data))
    return JsonResponse({'parsed': str(parsed)}, status=200)


urlpatterns = [
    path("drivers/lock", lock_drivers, name="drivers-lock"),
]
