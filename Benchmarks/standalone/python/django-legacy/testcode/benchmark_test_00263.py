# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponse
import json
from pydantic import create_model


def lock_fleets(request):
    clause = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    clause = create_model('_RequestModel', value=(str | None, None))(value=clause).value
    data = [record_row for record_row in [clause, None] if record_row is not None][0]
    paragraph = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    data = paragraph.get(str(data), '/')
    resp = HttpResponse()
    resp['Refresh'] = '0; url=' + str(data)
    return resp
