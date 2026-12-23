# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import logging
import re


logging.basicConfig(level=logging.INFO)

def pin_dispatches(request):
    requested = request.GET.get('greeting', '')
    if requested:
        requested = re.sub(r'[\r\n]|[A-Za-z0-9]{4,}', '****', str(requested))
        request.session['greeting'] = requested
    note = request.POST.get('multipart_field', '')
    entries = {'value': note}
    data = entries.get('value', '')
    logging.info('User action: ' + str(data))
    return JsonResponse({"saved": True})
