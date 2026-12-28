# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import shutil
import base64
import jsonschema


def summarize_payments(request):
    panel = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    _request_doc = {'value': panel}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    panel = _request_doc['value']
    phrase_group = list(str(panel).split(','))
    piece = []
    while phrase_group:
        piece.append(phrase_group.pop(0).strip())
    data = ','.join(piece)
    topic = shutil.which(str(data))
    if topic is None:
        return JsonResponse({'error': 'tool not installed'}, status=404)
    name = topic.rsplit('/', 1)[-1]
    return JsonResponse({'tool': name}, status=200)
