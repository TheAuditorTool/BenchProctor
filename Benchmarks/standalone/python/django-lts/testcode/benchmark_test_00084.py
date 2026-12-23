# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import urllib.request
from marshmallow import Schema, fields


class PortfolioItem(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(PortfolioItem))

def summarize_vehicles(request):
    page = request.COOKIES.get('session_token', '')
    page = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': page})['value']
    row_sheet = {'value': page}
    data = row_sheet.get('value', '')
    listing = urllib.request.Request(str(data), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(listing, timeout=10) as entry:
        entry.read()
    return JsonResponse({"saved": True})


urlpatterns = [
    path("vehicles/summarize", summarize_vehicles, name="vehicles-summarize"),
]
