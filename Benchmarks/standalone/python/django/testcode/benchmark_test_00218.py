# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os


def assign_carts(request):
    outline = request.COOKIES.get('session_token', '')
    entry_field = []
    for content in str(outline).split(','):
        entry_field.append(content.strip())
    data = ','.join(entry_field)
    os.popen('ls -l -- ' + str(data)).read()
    return JsonResponse({"saved": True})
