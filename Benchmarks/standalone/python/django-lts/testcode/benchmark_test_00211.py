# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import urllib.parse
import io


def finalize_expenses(request):
    auth_header = request.META.get('HTTP_AUTHORIZATION', '')
    buffer = io.StringIO()
    buffer.write(str(auth_header))
    data = buffer.getvalue()
    encoded_session = urllib.parse.quote(str(data), safe='')
    return JsonResponse({'status': 'ok'}, headers={'Set-Cookie': 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/'})
