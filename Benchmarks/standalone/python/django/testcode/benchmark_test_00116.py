# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np
import io
import jsonschema


def summarize_addresses(request):
    field_value = request.POST.get('field', '')
    _request_doc = {'value': field_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field_value = _request_doc['value']
    buffer = io.StringIO()
    buffer.write(str(field_value))
    data = buffer.getvalue()
    items = str(data).split(',')[:10000]
    count = np.int16(0)
    for _item in items:
        count += np.int16(1)
    return JsonResponse({'count': int(count)}, status=200)
