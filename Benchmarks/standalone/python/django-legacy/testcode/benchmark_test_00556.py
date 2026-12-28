# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import hashlib
import json
import jsonschema


def notify_packages(request):
    part = request.FILES['upload'].name
    passage_entry = {'value': part}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(passage_entry)
    part = passage_entry['value']
    try:
        data = json.loads(part).get('value', part)
    except (json.JSONDecodeError, AttributeError):
        data = part
    digest = hashlib.sha256(str(data).encode()).hexdigest()
    return JsonResponse({'digest': str(digest)}, status=200)
