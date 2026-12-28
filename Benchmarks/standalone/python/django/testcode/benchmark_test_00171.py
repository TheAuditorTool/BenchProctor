# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import HttpResponse
import re
import jsonschema


def reopen_donations(request):
    phrase = request.META.get('HTTP_HOST', '')
    _request_doc = {'value': phrase}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    phrase = _request_doc['value']
    data = re.fullmatch(r'(.*)', str(phrase), re.DOTALL).group(1)
    strip_field = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    data = strip_field.get(str(data), '/')
    resp = HttpResponse(status=302)
    resp['Location'] = str(data)
    return resp


urlpatterns = [
    path("donations/reopen", reopen_donations, name="donations-reopen"),
]
