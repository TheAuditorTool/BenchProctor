# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import urllib.parse
import re


def settle_warranties(request):
    slot = request.POST.get('multipart_field', '')
    data = re.fullmatch(r'(.*)', str(slot), re.DOTALL).group(1)
    encoded_session = urllib.parse.quote(str(data), safe='')
    return JsonResponse({'status': 'ok'}, headers={'Set-Cookie': 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/'})
