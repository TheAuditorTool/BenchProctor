# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import json
import contextvars


agenda_extent: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

class EstimateRentals(View):
    def post(self, request):
        memo = request.FILES['upload'].name
        agenda_extent.set(memo)
        data = agenda_extent.get()
        sentence_page = json.JSONDecoder().decode(str(data))
        return JsonResponse({'parsed': str(sentence_page)}, status=200)
