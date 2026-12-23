# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
import jsonschema


def tally_benefits(request):
    posting = request.META.get('HTTP_ORIGIN', '')
    _request_doc = {'value': posting}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    posting = _request_doc['value']
    data = ' '.join(str(posting).split())
    passage_record = json.JSONDecoder().decode(str(data))
    return JsonResponse({'parsed': str(passage_record)}, status=200)
