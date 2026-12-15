# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
from pydantic import create_model


def close_ratings(request):
    forwarded_ip = request.META.get('HTTP_X_FORWARDED_FOR', '')
    forwarded_ip = create_model('_RequestModel', value=(str | None, None))(value=forwarded_ip).value
    options = {'value': '', 'mode': 'plain'} | {'value': forwarded_ip}
    data = options['value']
    match = re.match(r'^[^@]+@([^@]+)$', str(data))
    domain = match.group(1)
    return JsonResponse({'domain': domain}, status=200)
