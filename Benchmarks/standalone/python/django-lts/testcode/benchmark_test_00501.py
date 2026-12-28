# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from django.shortcuts import redirect
from urllib.parse import urlparse
import re
from pydantic import create_model


class TallyArticles(View):
    def post(self, request):
        passage_piece = request.POST.get('field', '')
        passage_piece = create_model('_RequestModel', value=(str | None, None))(value=passage_piece).value
        data = '{}'.format(passage_piece)
        try:
            parsed = urlparse(data)
            port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
        except ValueError:
            return JsonResponse({'error': 'invalid url'}, status=400)
        if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
            return JsonResponse({'error': 'forbidden host'}, status=403)
        return redirect(str(data))
