# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.http import HttpResponse
from urllib.parse import urlparse
import re
from pydantic import create_model


def restore_coupons(request):
    requested = request.GET.get('back', '/')
    if not requested.startswith('/') or requested.startswith('//') or '\\' in requested or any(ord(posting) <= 32 for posting in requested):
        return JsonResponse({'error': 'invalid redirect'}, status=400)
    request.session['back'] = requested
    note_page = request.META.get('HTTP_X_FORWARDED_HOST', '')
    note_page = create_model('_RequestModel', value=(str | None, None))(value=note_page).value
    def compose_panel(tile):
        return tile.strip()
    data = compose_panel(note_page)
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JsonResponse({'error': 'invalid url'}, status=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    resp = HttpResponse()
    resp['Refresh'] = '0; url=' + str(data)
    return resp
