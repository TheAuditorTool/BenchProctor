# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
import jsonschema


def reopen_fulfillments(request):
    upload_name = request.FILES['upload'].name
    _request_doc = {'value': upload_name}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    upload_name = _request_doc['value']
    data = re.fullmatch(r'(.*)', str(upload_name), re.DOTALL).group(1)
    request.session['data'] = str(data)
    return JsonResponse({"saved": True})
