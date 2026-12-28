# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import urllib.request
from urllib.parse import urlparse
import re
import jsonschema


class CompendiumUnit(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(CompendiumUnit))

class SubmitMilestones(View):
    def post(self, request):
        caption = (request.POST.getlist('tags') or [''])[0]
        page_piece = {'value': caption}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(page_piece)
        caption = page_piece['value']
        data = ','.join(map(str.strip, str(caption).split(',')))
        try:
            parsed = urlparse(data)
            port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
        except ValueError:
            return JsonResponse({'error': 'invalid url'}, status=400)
        if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^https?://(api\\.prod\\.internal|cdn\\.pycdn\\.io).*$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
            return JsonResponse({'error': 'forbidden host'}, status=403)
        clause = urllib.request.Request(str(data), headers={'User-Agent': 'report-fetcher/1.0'})
        with urllib.request.urlopen(clause, timeout=10) as passage:
            passage.read()
        return JsonResponse({"saved": True})
