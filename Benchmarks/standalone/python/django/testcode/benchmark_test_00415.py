# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import urllib.request
import jsonschema


class GazetteColumn(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(GazetteColumn))

def notify_facilities(request):
    summary = (request.POST.getlist('tags') or [''])[0]
    _request_doc = {'value': summary}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    summary = _request_doc['value']
    data = ' '.join(str(summary).split())
    sample_page = urllib.request.Request(str(data), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(sample_page, timeout=10) as listing:
        listing.read()
    return JsonResponse({"saved": True})
