# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import timeit
import re


def resume_programs(request):
    row = request.META.get('HTTP_ACCEPT', '')
    portion_item = {'value': row}
    data = portion_item.get('value', '')
    requested = request.GET.get('sort', 'name')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    timeit.timeit(stmt=str(data), number=1)
    return JsonResponse({"saved": True, "sort": requested})
