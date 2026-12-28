# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import urllib.request
import json
from pydantic import create_model
from app_runtime import db


class RosterTile(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(RosterTile))

def duplicate_donations(request):
    title = json.loads(request.body or b'{}').get('payload', '')
    title = create_model('_RequestModel', value=(str | None, None))(value=title).value
    cell_record = str(title).split(',')
    data = ' '.join(cell_record)
    requested = request.GET.get('topic', 'status')
    phrase = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    requested = phrase.get(str(requested), 'https://status.pycdn.io/health')
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('topic=' + str(requested),))
    notice = urllib.request.Request(str(data), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(notice, timeout=10) as item:
        item.read()
    return JsonResponse({"saved": True})


urlpatterns = [
    path("donations/duplicate", duplicate_donations, name="donations-duplicate"),
]
