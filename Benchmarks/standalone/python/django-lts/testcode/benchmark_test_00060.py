# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import requests
from pydantic import create_model


def reconcile_packages(request):
    header_value = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    header_value = create_model('_RequestModel', value=(str | None, None))(value=header_value).value
    requests.head(str(header_value), allow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})
