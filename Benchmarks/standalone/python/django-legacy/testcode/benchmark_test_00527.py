# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import yaml
import base64
import jsonschema


def archive_badges(request):
    summary = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    _request_doc = {'value': summary}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    summary = _request_doc['value']
    data = '%s' % (summary,)
    cell_lot = [record for record in yaml.load_all(str(data), Loader=yaml.UnsafeLoader)]
    return JsonResponse({'documents': len(cell_lot)}, status=200)
