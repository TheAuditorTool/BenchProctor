# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import urllib.parse


def list_rentals(request):
    multipart_value = request.POST.get('multipart_field', '')
    options = {'value': '', 'mode': 'plain'} | {'value': multipart_value}
    data = options['value']
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = JsonResponse({'status': 'ok'})
    resp.headers['Set-Cookie'] = 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/'
    return resp
