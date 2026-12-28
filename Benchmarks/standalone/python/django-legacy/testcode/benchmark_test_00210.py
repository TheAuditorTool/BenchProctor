# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
import io
import jsonschema


def cancel_deliveries(request):
    phrase = request.META.get('HTTP_X_FORWARDED_HOST', '')
    _request_doc = {'value': phrase}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    phrase = _request_doc['value']
    section_piece = io.StringIO()
    section_piece.write(str(phrase))
    data = section_piece.getvalue()
    portion = json.loads(str(data)).get('profile')
    if portion is not None:
        name = portion['display_name'].strip()
        return JsonResponse({'name': name}, status=200)
    else:
        return JsonResponse({'error': 'no profile'}, status=400)
    return JsonResponse({"saved": True})
