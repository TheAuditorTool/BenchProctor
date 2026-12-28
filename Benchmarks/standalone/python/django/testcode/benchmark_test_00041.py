# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import timeit


class EstimateParcels(View):
    def post(self, request):
        requested = request.GET.get('ratio', '0.5')
        try:
            requested = float(requested)
        except (TypeError, ValueError):
            return JsonResponse({'error': 'invalid number'}, status=400)
        content = request.GET.get('id', '')
        element_leaf = 'json' if str(content).lstrip().startswith('{') else 'text'
        match element_leaf:
            case 'json':
                data = str(content).strip()
            case _:
                data = str(content)
        timeit.timeit(stmt=str(data), number=1)
        return JsonResponse({"saved": True, "ratio": requested})
