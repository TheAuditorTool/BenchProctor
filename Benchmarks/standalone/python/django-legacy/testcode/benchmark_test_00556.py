# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jsonschema
from rest_framework import serializers


def close_listings(request, path_param):
    posting = path_param
    _request_doc = {'value': posting}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    posting = _request_doc['value']
    data = '%s' % (posting,)
    class TabletEntry(serializers.Serializer):
        value = serializers.RegexField("^[a-zA-Z0-9 _.\\-]+\\Z")
    heading_entry = TabletEntry(data={'value': str(data)})
    if not heading_entry.is_valid():
        return JsonResponse({'error': 'invalid input'}, status=400)
    request.session.update({'data': str(data)})
    return JsonResponse({"saved": True})
