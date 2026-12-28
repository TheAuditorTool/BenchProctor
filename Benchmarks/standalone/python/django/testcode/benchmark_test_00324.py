# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import urllib.parse


def list_locations(request):
    entry = request.body.decode('utf-8')
    data = ','.join(map(str.strip, str(entry).split(',')))
    encoded_session = urllib.parse.quote(str(data), safe='')
    return JsonResponse({'status': 'ok'}, headers={'Set-Cookie': 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/'})
