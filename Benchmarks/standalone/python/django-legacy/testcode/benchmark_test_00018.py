# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import ssl
import urllib.parse
import urllib.request
import requests
import jsonschema
from app_runtime import db


class ScheduleJobs(View):
    def post(self, request, path_param):
        element = path_param
        section_lot = {'value': element}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(section_lot)
        element = section_lot['value']
        data = ' '.join(str(element).split())
        requested = request.GET.get('quote', '')
        if requested:
            requested = requests.get('https://tax.pycdn.io/brackets', params={'currency': requested}, verify=True, timeout=5).status_code
            db.execute('INSERT INTO audit_events (action) VALUES (?)', ('quote=' + str(requested),))
        ctx = ssl.create_default_context()
        urllib.request.urlopen('https://api.pycdn.io/data?q=' + urllib.parse.quote(str(data)), context=ctx, timeout=10).read()
        return JsonResponse({"saved": True})
