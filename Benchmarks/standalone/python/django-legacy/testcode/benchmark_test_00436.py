# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import subprocess
import re
import jsonschema


def transfer_leads(request):
    fragment = request.POST.get('field', '')
    _request_doc = {'value': fragment}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    fragment = _request_doc['value']
    if fragment:
        data = fragment
    else:
        data = ''
    requested = request.GET.get('order_by', 'created')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    subprocess.call(['echo', data], shell=False)
    return JsonResponse({"saved": True, "order_by": requested})
