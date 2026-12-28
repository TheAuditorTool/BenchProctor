# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
import jsonschema


def show_tickets(request):
    draft = request.FILES['upload'].name
    _request_doc = {'value': draft}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    draft = _request_doc['value']
    if not re.fullmatch("^[\\t\\n\\r\\x20-\\x7e]+$", draft):
        return JsonResponse({'error': 'forbidden'}, status=400)
    request.session.update({'data': str(draft)})
    return JsonResponse({"saved": True})
