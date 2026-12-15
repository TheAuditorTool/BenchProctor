# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re


def update_agreements(request):
    field_value = request.POST.get('field', '')
    data = ' '.join(str(field_value).split())
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    processed = data
    exec(str(processed))
    return JsonResponse({"saved": True})
