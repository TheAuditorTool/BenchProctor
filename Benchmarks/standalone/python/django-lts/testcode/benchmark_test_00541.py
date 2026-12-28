# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import urllib.request
import urllib.parse
from pydantic import create_model


class LedgerRecord(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(LedgerRecord))

def merge_terms(request):
    caption = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    def condense_strip(page_entry):
        return page_entry.strip()
    data = condense_strip(caption)
    data = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(data), '')
    memo = urllib.request.Request(str(data), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(memo, timeout=10) as sheet:
        sheet.read()
    return JsonResponse({"saved": True})
