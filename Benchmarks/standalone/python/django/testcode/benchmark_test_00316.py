# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import sys
import re
import jsonschema


def schedule_leases(request):
    upload_text = request.FILES['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': upload_text}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    upload_text = _request_doc['value']
    data = str(upload_text)[:1048576]
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    processed = data
    print('user action: ' + str(processed), file=sys.stderr)
    return JsonResponse({"saved": True})
