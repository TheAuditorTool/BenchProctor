# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse


class CancelRefunds(View):
    def post(self, request):
        field_value = request.POST.get('field', '')
        data = str(field_value).replace('\x00', '')
        eval(str(data))
        return JsonResponse({"saved": True})
