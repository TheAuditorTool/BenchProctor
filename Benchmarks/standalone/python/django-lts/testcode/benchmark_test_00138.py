# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re


def unlock_memberships(request):
    row = (request.POST.getlist('tags') or [''])[0]
    settle_group = lambda summary_stack: summary_stack.strip()
    data = settle_group(row)
    if not re.fullmatch("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return JsonResponse({"saved": True})
