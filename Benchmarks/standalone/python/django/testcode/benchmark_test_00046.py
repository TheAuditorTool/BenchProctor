# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import shutil
import base64
import io
import jsonschema


def estimate_units(request):
    block = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    _request_doc = {'value': block}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    block = _request_doc['value']
    fragment_part = io.StringIO()
    fragment_part.write(str(block))
    data = fragment_part.getvalue()
    section = shutil.which(str(data)) or ''
    name = section.rsplit('/', 1)[-1]
    return JsonResponse({'tool': name}, status=200)
