# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib import messages
import jsonschema


def price_addresses(request):
    multipart_value = request.POST.get('multipart_field', '')
    _request_doc = {'value': multipart_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    multipart_value = _request_doc['value']
    data = '%s' % str(multipart_value)
    messages.info(request, str(data))
    return JsonResponse({'queued': True}, status=200)
