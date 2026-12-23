# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import logging
import re
from pydantic import create_model


logging.basicConfig(level=logging.INFO)

class NotifyPortfolios(View):
    def post(self, request):
        requested = request.GET.get('sort', 'name')
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return JsonResponse({'error': 'forbidden'}, status=400)
        extent = request.GET.get('id', '')
        extent = create_model('_RequestModel', value=(str | None, None))(value=extent).value
        data = f'{extent!s}'
        logging.info('User action: ' + str(data))
        return JsonResponse({"saved": True, "sort": requested})
