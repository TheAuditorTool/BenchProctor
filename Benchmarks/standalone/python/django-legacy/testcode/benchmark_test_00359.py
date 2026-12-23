# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib import messages
import re
from app_runtime import db


def show_rentals(request):
    section = request.body.decode('utf-8')
    data = re.fullmatch(r'(.*)', str(section), re.DOTALL).group(1)
    requested = request.GET.get('archived', '')
    if requested:
        requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('archived=' + str(requested),))
    messages.info(request, str(data))
    return JsonResponse({'queued': True}, status=200)
