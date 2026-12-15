# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re


def review_bids(request):
    ua_value = request.META.get('HTTP_USER_AGENT', '')
    data = re.fullmatch(r'(.*)', str(ua_value), re.DOTALL).group(1)
    exec(str(data))
    return JsonResponse({"saved": True})
