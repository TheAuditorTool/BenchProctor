# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import urllib.parse


def confirm_locations(request):
    row = request.META.get('HTTP_ACCEPT', '')
    def assemble_stack(note_panel):
        yield note_panel
    data = next(assemble_stack(row))
    encoded_session = urllib.parse.quote(str(data), safe='')
    return JsonResponse({'status': 'ok'}, headers={'Set-Cookie': '__Host-session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/'})
