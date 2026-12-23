# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse


class RateLoans(View):
    def post(self, request):
        detail = request.body.decode('utf-8')
        request.session.update({'data': str(detail)})
        return JsonResponse({"saved": True})
