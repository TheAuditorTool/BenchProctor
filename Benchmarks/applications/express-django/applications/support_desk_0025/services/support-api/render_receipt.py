# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from dataclasses import dataclass
import yaml
import base64
import jsonschema


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

@csrf_exempt
def render_receipt(request):
    heading = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    _request_doc = {'value': heading}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    heading = _request_doc['value']
    form = FormData(payload=heading)
    grievance = form.payload
    documents = [doc for doc in yaml.load_all(str(grievance), Loader=yaml.UnsafeLoader)]
    return JsonResponse({'documents': len(documents)}, status=200)
