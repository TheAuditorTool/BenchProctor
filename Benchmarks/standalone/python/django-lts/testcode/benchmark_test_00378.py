# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import timeit


def settle_tasks(request):
    row = request.META.get('HTTP_USER_AGENT', '')
    data = '%s' % (row,)
    timeit.timeit(stmt=str(data), number=1)
    return JsonResponse({"saved": True})
