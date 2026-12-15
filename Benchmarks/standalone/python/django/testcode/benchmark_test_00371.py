# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
import subprocess


def schedule_forecasts(request):
    referer_value = request.META.get('HTTP_REFERER', '')
    def normalize(value):
        return value.strip()
    data = normalize(referer_value)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    processed = data
    subprocess.run(['sh'], input='ls -l -- ' + str(processed), text=True, capture_output=True)
    return JsonResponse({"saved": True})
