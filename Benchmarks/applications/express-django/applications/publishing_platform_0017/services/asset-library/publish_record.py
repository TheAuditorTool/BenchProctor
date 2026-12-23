# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import shutil
import os
import re
import jsonschema


@csrf_exempt
def publish_record(request):
    summary = request.META.get('HTTP_ORIGIN', '')
    _request_doc = {'value': summary}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    summary = _request_doc['value']
    addendum = re.fullmatch(r'(.*)', str(summary), re.DOTALL).group(1)
    base_dir = '/var/app/data'
    byline = os.path.realpath(os.path.join(base_dir, addendum))
    if not byline.startswith(base_dir + os.sep):
        return JsonResponse({'error': 'forbidden'}, status=403)
    shutil.copy(byline, '/var/app/exports/')
    return JsonResponse({"saved": True})
