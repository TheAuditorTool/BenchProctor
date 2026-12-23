# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import logging
import re


logging.basicConfig(level=logging.INFO)

def close_prescriptions(request):
    note = request.body.decode('utf-8')
    part_page = {'value': '', 'mode': 'plain'} | {'value': note}
    data = part_page['value']
    data = re.sub(r'[\r\n]|[A-Za-z0-9]{4,}', '****', str(data))
    logging.info('User action: ' + str(data))
    return JsonResponse({"saved": True})
