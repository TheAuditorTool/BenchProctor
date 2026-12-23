# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import urllib.parse


def schedule_grants(request):
    accept_value = request.META.get('HTTP_ACCEPT', '')
    data = '%s' % str(accept_value)
    encoded_session = urllib.parse.quote(str(data), safe='')
    return JsonResponse({'status': 'ok'}, headers={'Set-Cookie': 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/'})
