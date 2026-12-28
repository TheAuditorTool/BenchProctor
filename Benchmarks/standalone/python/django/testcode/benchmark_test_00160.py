# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re


def transfer_periods(request):
    requested = request.GET.get('order_by', 'created')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    extent = request.body.decode('utf-8')
    data = '{}'.format(extent)
    eval(str(data))
    return JsonResponse({"saved": True, "order_by": requested})
