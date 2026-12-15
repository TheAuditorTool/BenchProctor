# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
import subprocess
import jsonschema


@csrf_exempt
def render_batch(request):
    note = request.META.get('HTTP_AUTHORIZATION', '')
    _request_doc = {'value': note}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    note = _request_doc['value']
    parts = str(note).split(',')
    montage = ' '.join(parts)
    if not re.fullmatch("^(asc|desc|name|created)$", str(montage)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    rendition = montage
    subprocess.run(['sh'], input='ls -l -- ' + str(rendition), text=True, capture_output=True)
    return JsonResponse({"saved": True})
