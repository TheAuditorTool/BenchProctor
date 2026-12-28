# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import sys
import re


def create_forecasts(request):
    row = request.POST.get('multipart_field', '')
    data = str(row).replace('\x00', '')
    data = re.sub(r'[\r\n]|[A-Za-z0-9]{4,}', '****', str(data))
    print('user action: ' + str(data), file=sys.stderr)
    return JsonResponse({"saved": True})
