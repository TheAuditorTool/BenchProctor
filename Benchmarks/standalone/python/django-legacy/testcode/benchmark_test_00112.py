# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import urllib.request
import json
import urllib.parse
from pydantic import create_model
from app_runtime import db


class JournalRecord(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(JournalRecord))

class PublishParcels(View):
    def post(self, request):
        detail = json.loads(request.body or b'{}').get('payload', '')
        detail = create_model('_RequestModel', value=(str | None, None))(value=detail).value
        remark_field = str(detail).split(',')
        data = ' '.join(remark_field)
        requested = request.GET.get('topic', 'status')
        element = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
        requested = element.get(str(requested), 'https://status.pycdn.io/health')
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('topic=' + str(requested),))
        data = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(data), '')
        item = urllib.request.Request(str(data), headers={'User-Agent': 'report-fetcher/1.0'})
        with urllib.request.urlopen(item, timeout=10) as phrase:
            phrase.read()
        return JsonResponse({"saved": True})
