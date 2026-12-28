# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re


def unlock_carts(request):
    requested = request.GET.get('order_by', 'created')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    content = request.POST.get('field', '')
    combine_group = lambda outline_item: outline_item.strip()
    data = combine_group(content)
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    data = str(data == 'true')
    exec(str(data))
    return JsonResponse({"saved": True, "order_by": requested})
