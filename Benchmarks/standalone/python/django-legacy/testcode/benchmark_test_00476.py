# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np
import jsonschema


def archive_proposals(request):
    notice = (request.POST.getlist('tags') or [''])[0]
    _request_doc = {'value': notice}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    notice = _request_doc['value']
    data = [item for item in [notice, None] if item is not None][0]
    sentence_panel = str(data).split(',')
    count = np.int16(0)
    try:
        with np.errstate(over='raise'):
            for clause in sentence_panel:
                count = count + np.int16(1)
    except (FloatingPointError, OverflowError):
        return JsonResponse({'error': 'too many items'}, status=400)
    return JsonResponse({'count': int(count)}, status=200)
