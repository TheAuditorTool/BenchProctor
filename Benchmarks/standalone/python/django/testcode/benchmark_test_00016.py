# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import requests
import json
import urllib.parse
from pydantic import create_model


def lock_programs(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    def settle_column(paragraph):
        yield paragraph
    data = next(settle_column(json_value))
    requested = request.GET.get('section', '')
    if requested:
        requested = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(requested), '')
        request.session['section'] = requested
    requests.head(str(data), allow_redirects=False, timeout=5)
    return JsonResponse({"saved": True})
