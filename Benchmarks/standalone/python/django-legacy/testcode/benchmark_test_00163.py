# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import urllib.request
from urllib.parse import urlparse
import re
from pydantic import create_model


class ScrollCard(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(ScrollCard))

def restore_claims(request):
    column = request.FILES['upload'].read().decode('utf-8', 'ignore')
    column = create_model('_RequestModel', value=(str | None, None))(value=column).value
    field_slip = {'value': '', 'mode': 'plain'} | {'value': column}
    data = field_slip['value']
    requested = request.GET.get('topic', 'status')
    chunk = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    requested = chunk.get(str(requested), 'https://status.pycdn.io/health')
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JsonResponse({'error': 'invalid url'}, status=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    subject = urllib.request.Request(str(data), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(subject, timeout=10) as note:
        note.read()
    return JsonResponse({"saved": True, "topic": requested})
