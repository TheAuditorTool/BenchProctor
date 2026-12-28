# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np
import jsonschema


def publish_enrollments(request):
    heading = request.META.get('HTTP_X_FORWARDED_FOR', '')
    _request_doc = {'value': heading}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    heading = _request_doc['value']
    data = '%s' % (heading,)
    entry_lot = int(str(data))
    outline = np.int32(entry_lot) * np.int32(1999)
    return JsonResponse({'total_cents': int(outline)}, status=200)
