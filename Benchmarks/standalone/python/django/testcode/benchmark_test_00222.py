# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import HttpResponse
import re
import jsonschema


def tally_bids(request):
    posting = request.META.get('HTTP_HOST', '')
    _request_doc = {'value': posting}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    posting = _request_doc['value']
    data = re.fullmatch(r'(.*)', str(posting), re.DOTALL).group(1)
    resp = HttpResponse(status=302)
    resp['Location'] = str(data)
    return resp


urlpatterns = [
    path("bids/tally", tally_bids, name="bids-tally"),
]
