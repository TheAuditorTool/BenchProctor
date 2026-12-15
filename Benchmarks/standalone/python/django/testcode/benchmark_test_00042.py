# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np
import jsonschema


def suspend_leads(request):
    tag_value = (request.POST.getlist('tags') or [''])[0]
    _request_doc = {'value': tag_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tag_value = _request_doc['value']
    options = {'value': '', 'mode': 'plain'} | {'value': tag_value}
    data = options['value']
    items = str(data).split(',')
    count = np.int16(0)
    for _item in items:
        count += np.int16(1)
    return JsonResponse({'count': int(count)}, status=200)
