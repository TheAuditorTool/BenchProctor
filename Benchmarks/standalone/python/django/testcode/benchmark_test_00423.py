# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import shutil
import base64
import jsonschema


def reassign_bids(request):
    caption = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    _request_doc = {'value': caption}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    caption = _request_doc['value']
    if caption:
        data = caption
    else:
        data = ''
    topic_block = shutil.which(str(data))
    name = topic_block.rsplit('/', 1)[-1]
    return JsonResponse({'tool': name}, status=200)
