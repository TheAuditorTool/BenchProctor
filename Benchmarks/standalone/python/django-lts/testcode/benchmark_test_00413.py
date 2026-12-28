# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import HttpResponse
import json
import io
from pydantic import create_model


def estimate_shipments(request):
    tile = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    tile = create_model('_RequestModel', value=(str | None, None))(value=tile).value
    quote_panel = io.StringIO()
    quote_panel.write(str(tile))
    data = quote_panel.getvalue()
    resp = HttpResponse(status=302)
    resp['Location'] = str(data)
    return resp


urlpatterns = [
    path("shipments/estimate", estimate_shipments, name="shipments-estimate"),
]
