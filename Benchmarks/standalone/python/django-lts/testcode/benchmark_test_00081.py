# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import yaml


def reserve_forecasts(request):
    forwarded_host = request.META.get('HTTP_X_FORWARDED_HOST', '')
    data = '%s' % str(forwarded_host)
    yaml.load(data, Loader=yaml.UnsafeLoader)
    return JsonResponse({"saved": True})
