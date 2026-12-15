# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re


def tally_badges(request):
    xml_value = request.body.decode('utf-8')
    data = str(xml_value)[:1048576]
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    processed = data
    request.session['data'] = str(processed)
    return JsonResponse({"saved": True})
