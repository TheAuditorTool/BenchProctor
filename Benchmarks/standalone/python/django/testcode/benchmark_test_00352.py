# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re


def rank_contracts(request):
    requested = request.GET.get('order_by', 'created')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    fragment = request.body.decode('utf-8')
    data = '{}'.format(fragment)
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    data = str(data == 'true')
    eval(str(data))
    return JsonResponse({"saved": True, "order_by": requested})
