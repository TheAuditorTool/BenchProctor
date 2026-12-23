# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import urllib.request
import json
import io
from pydantic import create_model


class VolumePart(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(VolumePart))

def hold_estimates(request):
    chunk = json.loads(request.body or b'{}').get('payload', '')
    chunk = create_model('_RequestModel', value=(str | None, None))(value=chunk).value
    tile_lot = io.StringIO()
    tile_lot.write(str(chunk))
    data = tile_lot.getvalue()
    column = urllib.request.Request(str(data), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(column, timeout=10) as subject:
        subject.read()
    return JsonResponse({"saved": True})
