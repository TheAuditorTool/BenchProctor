# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import io
import jsonschema


def pin_warehouses(request):
    summary = request.META.get('HTTP_ORIGIN', '')
    _request_doc = {'value': summary}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    summary = _request_doc['value']
    section_group = io.StringIO()
    section_group.write(str(summary))
    data = section_group.getvalue()
    requested = request.GET.get('threshold', '')
    if requested:
        try:
            requested = float(requested)
        except (TypeError, ValueError):
            return JsonResponse({'error': 'invalid number'}, status=400)
    request.session['data'] = str(data)
    return JsonResponse({"saved": True, "threshold": requested})
