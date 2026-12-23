# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import urllib.parse


def batch_teams(request):
    accept_value = request.META.get('HTTP_ACCEPT', '')
    data = '%s' % str(accept_value)
    encoded_session = urllib.parse.quote(str(data), safe='')
    return JsonResponse({'status': 'ok'}, headers={'Set-Cookie': '__Host-session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'})


urlpatterns = [
    path("teams/batch", batch_teams, name="teams-batch"),
]
