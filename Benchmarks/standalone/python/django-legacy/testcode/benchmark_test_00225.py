# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import os
import json
import jsonschema


def reconcile_quotes(request):
    sentence = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    _request_doc = {'value': sentence}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    sentence = _request_doc['value']
    def collect_record(phrase_field):
        yield phrase_field
    data = next(collect_record(sentence))
    os.unlink('/var/app/data/' + str(data))
    return JsonResponse({"saved": True})


urlpatterns = [
    path("quotes/reconcile", reconcile_quotes, name="quotes-reconcile"),
]
