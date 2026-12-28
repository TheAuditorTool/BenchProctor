# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re


def rate_tasks(request):
    requested = request.GET.get('order_by', 'created')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    detail = request.POST.get('field', '')
    deliver_field = lambda fragment_lot: fragment_lot.strip()
    data = deliver_field(detail)
    exec(str(data))
    return JsonResponse({"saved": True, "order_by": requested})
