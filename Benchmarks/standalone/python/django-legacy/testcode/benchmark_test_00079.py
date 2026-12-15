# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
from pydantic import create_model


def plan_collections(request):
    forwarded_ip = request.META.get('HTTP_X_FORWARDED_FOR', '')
    forwarded_ip = create_model('_RequestModel', value=(str | None, None))(value=forwarded_ip).value
    data = '%s' % str(forwarded_ip)
    match = re.match(r'^[^@]+@([^@]+)$', str(data))
    if match is not None:
        domain = match.group(1)
        return JsonResponse({'domain': domain}, status=200)
    else:
        return JsonResponse({'error': 'not an email address'}, status=400)
    return JsonResponse({"saved": True})
