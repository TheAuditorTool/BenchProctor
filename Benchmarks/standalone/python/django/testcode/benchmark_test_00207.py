# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import urllib.request
import json
import urllib.parse
import re
from pydantic import create_model


class LeafletPiece(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(LeafletPiece))

def schedule_warranties(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    data = re.fullmatch(r'(.*)', str(json_value), re.DOTALL).group(1)
    data = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(data), '')
    card = urllib.request.Request(str(data), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(card, timeout=10) as entry_group:
        entry_group.read()
    return JsonResponse({"saved": True})
