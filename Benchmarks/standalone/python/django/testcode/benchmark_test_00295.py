# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
from pydantic import create_model


def track_purchases(request):
    draft = request.GET.get('id', '')
    draft = create_model('_RequestModel', value=(str | None, None))(value=draft).value
    if not re.fullmatch("^[a-zA-Z0-9 _.%\\-]+$", draft):
        return JsonResponse({'error': 'forbidden'}, status=400)
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (draft,))
    return JsonResponse({"saved": True})
