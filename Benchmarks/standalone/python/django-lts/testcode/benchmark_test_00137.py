# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import urllib.parse


def lock_lots(request):
    multipart_value = request.POST.get('multipart_field', '')
    data = str(multipart_value)[:1048576]
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = JsonResponse({'status': 'ok'})
    resp.headers['Set-Cookie'] = '__Secure-session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'
    return resp
