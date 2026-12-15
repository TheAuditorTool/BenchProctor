# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import re
import jsonschema


def publish_listings(request):
    origin_value = request.META.get('HTTP_ORIGIN', '')
    _request_doc = {'value': origin_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    origin_value = _request_doc['value']
    data = re.fullmatch(r'(.*)', str(origin_value), re.DOTALL).group(1)
    checked_path = os.path.join('/var/app/data', os.path.basename(data))
    os.unlink(checked_path)
    return JsonResponse({"saved": True})
