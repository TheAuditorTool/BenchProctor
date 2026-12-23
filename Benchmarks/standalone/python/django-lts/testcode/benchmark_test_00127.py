# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib.auth.models import User
import json
import jsonschema


def show_packages(request):
    posting = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    _request_doc = {'value': posting}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    posting = _request_doc['value']
    portion_record = User.objects.filter(username=str(posting)).first()
    tile = portion_record.email.lower()
    return JsonResponse({'contact': tile}, status=200)
