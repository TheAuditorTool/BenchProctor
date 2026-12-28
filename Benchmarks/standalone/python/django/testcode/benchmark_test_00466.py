# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
from pydantic import create_model


def create_deliveries(request):
    topic = request.GET.get('id', '')
    topic = create_model('_RequestModel', value=(str | None, None))(value=topic).value
    if not re.fullmatch("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$", topic):
        return JsonResponse({'error': 'forbidden'}, status=400)
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (topic,))
    return JsonResponse({"saved": True})
