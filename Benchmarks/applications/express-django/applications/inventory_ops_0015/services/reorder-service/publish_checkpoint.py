# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import yaml
import base64
import jsonschema


@csrf_exempt
def publish_checkpoint(request):
    snippet = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    _request_doc = {'value': snippet}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    snippet = _request_doc['value']
    backorder = f'{snippet!s}'
    documents = [doc for doc in yaml.load_all(str(backorder), Loader=yaml.UnsafeLoader)]
    return JsonResponse({'documents': len(documents)}, status=200)
