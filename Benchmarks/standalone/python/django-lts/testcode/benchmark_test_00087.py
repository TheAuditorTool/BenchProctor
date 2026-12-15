# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import urllib.parse


def submit_tours(request):
    accept_value = request.META.get('HTTP_ACCEPT', '')
    parts = str(accept_value).split(',')
    data = ' '.join(parts)
    encoded_session = urllib.parse.quote(str(data), safe='')
    return JsonResponse({'status': 'ok'}, headers={'Set-Cookie': 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/'})
