# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import subprocess
import re
import jsonschema


def review_leads(request):
    memo = request.META.get('HTTP_AUTHORIZATION', '')
    field_card = {'value': memo}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(field_card)
    memo = field_card['value']
    data = str(memo).replace('\x00', '')
    if not re.fullmatch("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    subprocess.Popen('echo ' + str(data), shell=True).wait()
    return JsonResponse({"saved": True})
