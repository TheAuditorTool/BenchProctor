# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponse
import json
from pydantic import create_model


def track_departments(request):
    strip = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    strip = create_model('_RequestModel', value=(str | None, None))(value=strip).value
    page_batch = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    strip = page_batch.get(str(strip), '/')
    resp = HttpResponse(status=302)
    resp['Location'] = str(strip)
    return resp
