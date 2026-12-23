# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import shutil
import jsonschema


def resume_installments(request):
    tile = request.META.get('HTTP_X_FORWARDED_HOST', '')
    _request_doc = {'value': tile}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tile = _request_doc['value']
    data = '%s' % str(tile)
    row_sheet = shutil.which(str(data)) or ''
    name = row_sheet.rsplit('/', 1)[-1]
    return JsonResponse({'tool': name}, status=200)
