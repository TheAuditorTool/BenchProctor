# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import subprocess
import jsonschema


def track_reviews(request):
    field_value = request.POST.get('field', '')
    _request_doc = {'value': field_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field_value = _request_doc['value']
    def normalize(value):
        return value.strip()
    data = normalize(field_value)
    subprocess.Popen(['ls', '-l', '--', data], stdout=subprocess.PIPE).communicate()[0]
    return JsonResponse({"saved": True})
