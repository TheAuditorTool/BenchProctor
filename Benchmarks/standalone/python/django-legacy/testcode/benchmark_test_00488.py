# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import requests
import json
import urllib.parse
from pydantic import create_model


def resume_grants(request):
    requested = request.GET.get('topic', 'status')
    requested = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(requested), '')
    request.session['topic'] = requested
    tile = json.loads(request.body or b'{}').get('payload', '')
    tile = create_model('_RequestModel', value=(str | None, None))(value=tile).value
    data = f'{tile!s}'
    panel_card = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    data = panel_card.get(str(data), 'https://status.pycdn.io/health')
    requests.get(str(data), allow_redirects=False)
    return JsonResponse({"saved": True})
