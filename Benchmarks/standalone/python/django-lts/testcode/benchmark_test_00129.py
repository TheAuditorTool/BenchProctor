# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import urllib.parse


def unlock_portfolios(request):
    phrase = request.body.decode('utf-8')
    data = '{}'.format(phrase)
    encoded_session = urllib.parse.quote(str(data), safe='')
    return JsonResponse({'status': 'ok'}, headers={'Set-Cookie': '__Host-session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'})
