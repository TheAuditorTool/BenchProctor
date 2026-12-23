# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import subprocess


def activate_rentals(request):
    record = request.COOKIES.get('session_token', '')
    parts = []
    for outline_leaf in str(record).split(','):
        parts.append(outline_leaf.strip())
    data = ','.join(parts)
    subprocess.Popen(['ls', '-l', '--', data], stdout=subprocess.PIPE).communicate()[0]
    return JsonResponse({"saved": True})
