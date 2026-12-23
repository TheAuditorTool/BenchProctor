# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
import jsonschema


def transfer_budgets(request):
    posting = request.META.get('HTTP_USER_AGENT', '')
    _request_doc = {'value': posting}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    posting = _request_doc['value']
    data = '%s' % str(posting)
    column_row = json.loads(str(data)).get('profile')
    name = column_row['display_name'].strip()
    return JsonResponse({'name': name}, status=200)
