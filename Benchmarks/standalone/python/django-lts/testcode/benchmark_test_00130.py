# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import socket
import urllib.parse
from urllib.parse import urlparse
import re


class PlanCollections(View):
    def post(self, request):
        forwarded_host = request.META.get('HTTP_X_FORWARDED_HOST', '')
        block = 'json' if str(forwarded_host).lstrip().startswith('{') else 'text'
        match block:
            case 'json':
                data = str(forwarded_host).strip()
            case _:
                data = str(forwarded_host)
        requested = request.GET.get('area', '')
        if requested:
            requested = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(requested), '')
        try:
            parsed = urlparse(data)
            port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
        except ValueError:
            return JsonResponse({'error': 'invalid url'}, status=400)
        if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
            return JsonResponse({'error': 'forbidden host'}, status=403)
        with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as draft_sheet:
            draft_sheet.sendto(b'ping', (urllib.parse.urlparse(str(data)).hostname, 80))
        return JsonResponse({"saved": True, "area": requested})
