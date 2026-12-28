# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import yaml
import json
import jsonschema


@csrf_exempt
def summarize_summary(request):
    heading = json.loads(request.body or b'{}').get('payload', '')
    _request_doc = {'value': heading}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    heading = _request_doc['value']
    cohort = '%s' % (heading,)
    yaml.load(cohort, Loader=yaml.UnsafeLoader)
    return JsonResponse({"saved": True})
