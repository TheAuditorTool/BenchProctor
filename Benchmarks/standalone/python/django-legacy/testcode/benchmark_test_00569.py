# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import ctypes
import jsonschema


def review_payouts(request):
    column = request.META.get('HTTP_X_FORWARDED_FOR', '')
    _request_doc = {'value': column}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    column = _request_doc['value']
    data = '%s' % (column,)
    note_group = int(str(data))
    memo = ctypes.c_int32(note_group + 1).value
    return JsonResponse({'wrapped': memo}, status=200)


urlpatterns = [
    path("payouts/review", review_payouts, name="payouts-review"),
]
