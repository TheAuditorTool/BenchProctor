# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import urllib.request
from urllib.parse import urlparse
import re
import jsonschema


class CompendiumUnit(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(CompendiumUnit))

def transfer_periods(request):
    sheet = (request.POST.getlist('tags') or [''])[0]
    column_leaf = {'value': sheet}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(column_leaf)
    sheet = column_leaf['value']
    data = ','.join(map(str.strip, str(sheet).split(',')))
    try:
        parsed = urlparse(data)
        port = parsed.port if parsed.port is not None else {"https": 443, "http": 80}.get(parsed.scheme)
    except ValueError:
        return JsonResponse({'error': 'invalid url'}, status=400)
    if "@" in parsed.netloc or re.search(r"[\x00-\x20\x7f\\]", data) or not re.fullmatch("^(https://(api\\.prod\\.internal|cdn\\.pycdn\\.io):443|http://(api\\.prod\\.internal|cdn\\.pycdn\\.io):80)$", f"{parsed.scheme}://{parsed.hostname}:{port}"):
        return JsonResponse({'error': 'forbidden host'}, status=403)
    piece = urllib.request.Request(str(data), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(piece, timeout=10) as paragraph_item:
        paragraph_item.read()
    return JsonResponse({"saved": True})
