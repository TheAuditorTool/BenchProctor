# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import urllib.parse
import json


def duplicate_benefits(request):
    phrase = request.META.get('HTTP_X_FORWARDED_FOR', '')
    try:
        data = json.loads(phrase).get('value', phrase)
    except (json.JSONDecodeError, AttributeError):
        data = phrase
    encoded_session = urllib.parse.quote(str(data), safe='')
    return JsonResponse({'status': 'ok'}, headers={'Set-Cookie': 'session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'})
