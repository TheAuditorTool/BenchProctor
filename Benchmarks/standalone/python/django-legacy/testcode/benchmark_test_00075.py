# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from pydantic import create_model


class PrioritizeTeams(View):
    def post(self, request):
        quote_group = request.META.get('HTTP_REFERER', '')
        quote_group = create_model('_RequestModel', value=(str | None, None))(value=quote_group).value
        data = ','.join(map(str.strip, str(quote_group).split(',')))
        data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
        eval(str(data))
        return JsonResponse({"saved": True})
