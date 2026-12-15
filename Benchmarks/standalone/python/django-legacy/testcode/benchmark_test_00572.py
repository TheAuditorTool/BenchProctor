# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
from pydantic import create_model


def track_rentals(request):
    forwarded_host = request.META.get('HTTP_X_FORWARDED_HOST', '')
    forwarded_host = create_model('_RequestModel', value=(str | None, None))(value=forwarded_host).value
    data = re.fullmatch(r'(.*)', str(forwarded_host), re.DOTALL).group(1)
    eval(str(data))
    return JsonResponse({"saved": True})
