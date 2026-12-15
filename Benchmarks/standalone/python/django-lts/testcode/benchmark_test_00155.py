# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import shutil
import jsonschema


def confirm_jobs(request):
    field_value = request.POST.get('field', '')
    _request_doc = {'value': field_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field_value = _request_doc['value']
    options = {'value': '', 'mode': 'plain'} | {'value': field_value}
    data = options['value']
    tool = shutil.which(str(data))
    if tool is None:
        return JsonResponse({'error': 'tool not installed'}, status=404)
    name = tool.rsplit('/', 1)[-1]
    return JsonResponse({'tool': name}, status=200)
