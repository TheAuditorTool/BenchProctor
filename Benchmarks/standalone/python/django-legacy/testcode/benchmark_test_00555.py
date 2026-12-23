# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import logging
import re


logging.basicConfig(level=logging.INFO)

class AssignKits(View):
    def post(self, request):
        requested = request.GET.get('greeting', '')
        if requested:
            requested = re.sub(r'[\r\n]|[A-Za-z0-9]{4,}', '****', str(requested))
            request.session['greeting'] = requested
        block = request.POST.get('multipart_field', '')
        entries = {'value': block}
        data = entries.get('value', '')
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return JsonResponse({'error': 'forbidden'}, status=400)
        logging.info('User action: ' + str(data))
        return JsonResponse({"saved": True})
