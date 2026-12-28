# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from django.http import HttpResponse
from urllib.parse import urlparse
import re
from pydantic import create_model


class RestoreMemberships(View):
    def post(self, request):
        subject = request.META.get('HTTP_X_FORWARDED_HOST', '')
        subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
        def arrange_block(passage_part):
            yield passage_part
        data = next(arrange_block(subject))
        try:
            parsed = urlparse(data)
            port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
        except ValueError:
            return JsonResponse({'error': 'invalid url'}, status=400)
        if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^https?://(api\\.prod\\.internal|cdn\\.pycdn\\.io).*$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
            return JsonResponse({'error': 'forbidden host'}, status=403)
        resp = HttpResponse()
        resp['Refresh'] = '0; url=' + str(data)
        return resp
