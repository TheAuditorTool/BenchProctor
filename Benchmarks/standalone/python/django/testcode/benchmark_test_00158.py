# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import sys
import re
from pydantic import create_model


def price_carriers(request):
    requested = request.GET.get('verbose', '')
    if requested:
        requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    user_id = request.GET.get('id', '')
    user_id = create_model('_RequestModel', value=(str | None, None))(value=user_id).value
    subject = str(user_id).split(',')
    data = ' '.join(subject)
    data = re.sub(r'[\r\n]|[A-Za-z0-9]{4,}', '****', str(data))
    print('user action: ' + str(data), file=sys.stderr)
    return JsonResponse({"saved": True, "verbose": requested})
