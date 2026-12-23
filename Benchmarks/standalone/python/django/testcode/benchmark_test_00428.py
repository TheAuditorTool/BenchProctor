# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import urllib.request
import json
import re
from pydantic import create_model


class RegisterCard(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(RegisterCard))

def duplicate_channels(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    data = re.fullmatch(r'(.*)', str(json_value), re.DOTALL).group(1)
    posting = urllib.request.Request(str(data), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(posting, timeout=10) as sample_tile:
        sample_tile.read()
    return JsonResponse({"saved": True})
