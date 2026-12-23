# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import shutil
import base64
import jsonschema


def archive_products(request):
    segment = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    _request_doc = {'value': segment}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    segment = _request_doc['value']
    if segment:
        data = segment
    else:
        data = ''
    notice_panel = shutil.which(str(data)) or ''
    name = notice_panel.rsplit('/', 1)[-1]
    return JsonResponse({'tool': name}, status=200)
