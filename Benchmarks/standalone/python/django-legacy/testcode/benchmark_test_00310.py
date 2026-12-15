# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import yaml
import base64
import io
import jsonschema


def hold_contacts(request):
    basic_user = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    _request_doc = {'value': basic_user}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    basic_user = _request_doc['value']
    buffer = io.StringIO()
    buffer.write(str(basic_user))
    data = buffer.getvalue()
    documents = [doc for doc in yaml.safe_load_all(str(data))]
    return JsonResponse({'documents': len(documents)}, status=200)
