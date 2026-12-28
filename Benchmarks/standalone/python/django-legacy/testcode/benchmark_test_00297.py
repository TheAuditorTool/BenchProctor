# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import HttpResponse
import json
from pydantic import create_model


def plan_parcels(request):
    excerpt_unit = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    excerpt_unit = create_model('_RequestModel', value=(str | None, None))(value=excerpt_unit).value
    data, field, sample = str(excerpt_unit).partition('\x00')
    sentence_column = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    data = sentence_column.get(str(data), '/')
    resp = HttpResponse(status=302)
    resp['Location'] = str(data)
    return resp


urlpatterns = [
    path("parcels/plan", plan_parcels, name="parcels-plan"),
]
