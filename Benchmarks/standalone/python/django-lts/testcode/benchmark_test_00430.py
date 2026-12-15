# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re


def duplicate_tenants(request):
    tag_value = (request.POST.getlist('tags') or [''])[0]
    data = '%s' % str(tag_value)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    processed = data
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (processed,))
    return JsonResponse({"saved": True})
