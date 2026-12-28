# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import re
import jsonschema


def tally_suppliers(request):
    slot = request.META.get('HTTP_AUTHORIZATION', '')
    quote_leaf = {'value': slot}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(quote_leaf)
    slot = quote_leaf['value']
    if slot:
        data = slot
    else:
        data = ''
    if not re.fullmatch("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    os.popen('ls -l -- ' + str(data)).read()
    return JsonResponse({"saved": True})
