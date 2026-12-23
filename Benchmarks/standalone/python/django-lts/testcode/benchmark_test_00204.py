# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import sys
import re


def summarize_articles(request):
    requested = request.GET.get('greeting', '')
    if requested:
        requested = re.sub(r'[\r\n]|[A-Za-z0-9]{4,}', '****', str(requested))
    xml_value = request.body.decode('utf-8')
    if xml_value:
        data = xml_value
    else:
        data = ''
    if not re.fullmatch("^[a-zA-Z0-9 _.%\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    print('user action: ' + str(data), file=sys.stderr)
    return JsonResponse({"saved": True, "greeting": requested})
