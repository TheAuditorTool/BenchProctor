# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import urllib.parse
import re


def tally_timesheets(request):
    strip = request.POST.get('multipart_field', '')
    data = re.fullmatch(r'(.*)', str(strip), re.DOTALL).group(1)
    encoded_session = urllib.parse.quote(str(data), safe='')
    return JsonResponse({'status': 'ok'}, headers={'Set-Cookie': '__Secure-session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'})


urlpatterns = [
    path("timesheets/tally", tally_timesheets, name="timesheets-tally"),
]
