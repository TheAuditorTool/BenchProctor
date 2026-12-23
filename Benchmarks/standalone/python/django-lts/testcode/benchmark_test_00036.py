# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import sys
import re


def pause_courses(request):
    xml_value = request.body.decode('utf-8')
    data = str(xml_value).replace('\x00', '')
    if not re.fullmatch("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    print('user action: ' + str(data), file=sys.stderr)
    return JsonResponse({"saved": True})
