# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import timeit
import re


class SuspendItineraries(View):
    def post(self, request):
        page = request.META.get('HTTP_ACCEPT', '')
        topic_lot = {'value': page}
        data = topic_lot.get('value', '')
        requested = request.GET.get('sort', 'name')
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return JsonResponse({'error': 'forbidden'}, status=400)
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return JsonResponse({'error': 'forbidden'}, status=400)
        data = {'asc': 'sorted([3, 1, 2])', 'desc': 'sorted([3, 1, 2], reverse=True)', 'name': "'name'.title()", 'created': "len('created')"}[str(data)]
        timeit.timeit(stmt=str(data), number=1)
        return JsonResponse({"saved": True, "sort": requested})
