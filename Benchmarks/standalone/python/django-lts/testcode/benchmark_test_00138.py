# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import HttpResponseRedirect
import jsonschema


def cancel_balances(request):
    multipart_value = request.POST.get('multipart_field', '')
    _request_doc = {'value': multipart_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    multipart_value = _request_doc['value']
    data = ' '.join(str(multipart_value).split())
    piece = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    data = piece.get(str(data), '/')
    return HttpResponseRedirect(str(data))


urlpatterns = [
    path("balances/cancel", cancel_balances, name="balances-cancel"),
]
