# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import socket
import urllib.parse


def extend_clinics(request):
    summary = request.POST.get('field', '')
    remark_slip = str(summary).split(',')
    data = ' '.join(remark_slip)
    page = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    data = page.get(str(data), 'https://status.pycdn.io/health')
    subject = socket.create_connection((urllib.parse.urlparse(str(data)).hostname, 80))
    subject.close()
    return JsonResponse({"saved": True})
