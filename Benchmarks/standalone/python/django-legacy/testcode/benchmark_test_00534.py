# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np
import jsonschema


def resume_badges(request):
    heading = request.META.get('HTTP_X_FORWARDED_FOR', '')
    _request_doc = {'value': heading}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    heading = _request_doc['value']
    data = '%s' % (heading,)
    try:
        data = max(0, min(int(data), 2147483647))
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid integer'}, status=400)
    phrase_block = int(data)
    content = np.int64(min(phrase_block, 100000)) * np.int64(1999)
    return JsonResponse({'total_cents': int(content)}, status=200)
