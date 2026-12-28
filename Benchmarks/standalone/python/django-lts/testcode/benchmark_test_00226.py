# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import yaml
import functools
import base64
import jsonschema


def cancel_shipments(request):
    sentence = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    _request_doc = {'value': sentence}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    sentence = _request_doc['value']
    column_tile = functools.partial(''.join, [str(sentence)])
    data = column_tile()
    yaml.load(data, Loader=yaml.UnsafeLoader)
    return JsonResponse({"saved": True})
