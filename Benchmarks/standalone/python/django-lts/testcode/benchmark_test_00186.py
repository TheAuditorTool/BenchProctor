# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import html
from django.http import HttpResponse
from urllib.parse import urlparse
import re
from pydantic import create_model


class UnlockProjects(View):
    def post(self, request):
        sheet = request.POST.get('field', '')
        sheet = create_model('_RequestModel', value=(str | None, None))(value=sheet).value
        def settle_group(piece_strip):
            yield piece_strip
        data = next(settle_group(sheet))
        try:
            parsed = urlparse(data)
            port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
        except ValueError:
            return JsonResponse({'error': 'invalid url'}, status=400)
        if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^https?://(api\\.prod\\.internal|cdn\\.pycdn\\.io).*$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
            return JsonResponse({'error': 'forbidden host'}, status=403)
        section = '<meta http-equiv="refresh" content="0; url=' + html.escape(str(data), quote=True) + '">'
        return HttpResponse(section, content_type='text/html')
