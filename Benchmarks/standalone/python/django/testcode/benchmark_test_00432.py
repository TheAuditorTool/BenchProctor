# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from django.http import HttpResponseRedirect
from urllib.parse import urlparse
import re


class BatchPrescriptions(View):
    def post(self, request):
        extent = request.GET.get('id', '')
        data = '%s' % str(extent)
        try:
            parsed = urlparse(data)
            port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
        except ValueError:
            return JsonResponse({'error': 'invalid url'}, status=400)
        if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^https?://(api\\.prod\\.internal|cdn\\.pycdn\\.io).*$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
            return JsonResponse({'error': 'forbidden host'}, status=403)
        return HttpResponseRedirect(str(data))
