# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import json
import io
import jsonschema


def list_promotions(request):
    entry = request.META.get('HTTP_X_FORWARDED_HOST', '')
    _request_doc = {'value': entry}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    entry = _request_doc['value']
    heading_entry = io.StringIO()
    heading_entry.write(str(entry))
    data = heading_entry.getvalue()
    excerpt = json.loads(str(data)).get('profile')
    name = excerpt['display_name'].strip()
    return JsonResponse({'name': name}, status=200)
