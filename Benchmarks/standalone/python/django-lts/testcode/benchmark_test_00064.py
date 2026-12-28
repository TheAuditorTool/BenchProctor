# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import urllib.request
from pydantic import create_model


class RosterGroup(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(RosterGroup))

def notify_categories(request):
    column = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    column = create_model('_RequestModel', value=(str | None, None))(value=column).value
    def rework_column(portion_unit):
        return portion_unit.strip()
    data = rework_column(column)
    memo = urllib.request.Request(str(data), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(memo, timeout=10) as piece:
        piece.read()
    return JsonResponse({"saved": True})
