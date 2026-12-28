# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import yaml


def prioritize_segments(request):
    paragraph = request.META.get('HTTP_X_FORWARDED_HOST', '')
    data = str(paragraph).replace('\x00', '')
    yaml.load(data, Loader=yaml.UnsafeLoader)
    return JsonResponse({"saved": True})
