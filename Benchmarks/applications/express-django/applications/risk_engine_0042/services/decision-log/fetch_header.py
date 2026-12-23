# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import re
import jsonschema


@csrf_exempt
def fetch_header(request):
    notice = request.POST.get('field', '')
    _request_doc = {'value': notice}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    notice = _request_doc['value']
    verdict = str(notice).replace('\x00', '')
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", verdict):
        return JsonResponse({'error': 'forbidden'}, status=400)
    os.unlink('/var/app/data/' + str(verdict))
    return JsonResponse({"saved": True})
