# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re


def reassign_vehicles(request):
    accept_value = request.META.get('HTTP_ACCEPT', '')
    data = re.fullmatch(r'(.*)', str(accept_value), re.DOTALL).group(1)
    eval(str(data))
    return JsonResponse({"saved": True})
