# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
from pydantic import create_model


def reconcile_locations(request):
    block = request.POST.get('field', '')
    block = create_model('_RequestModel', value=(str | None, None))(value=block).value
    entries = {'value': block}
    data = entries.get('value', '')
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return JsonResponse({"saved": True})
