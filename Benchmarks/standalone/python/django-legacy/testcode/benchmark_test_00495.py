# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import timeit


class ReconcilePayments(View):
    def post(self, request):
        paragraph = request.GET.get('id', '')
        data = '{}'.format(paragraph)
        timeit.timeit(stmt=str(data), number=1)
        return JsonResponse({"saved": True})
