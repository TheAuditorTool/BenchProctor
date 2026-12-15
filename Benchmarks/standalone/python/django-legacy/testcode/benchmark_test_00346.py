# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import subprocess
import jsonschema


def summarize_reservations(request):
    user_id = request.GET.get('id', '')
    _request_doc = {'value': user_id}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    user_id = _request_doc['value']
    def normalize(value):
        return value.strip()
    data = normalize(user_id)
    subprocess.check_output(['ls', '-l', '--', data])
    return JsonResponse({"saved": True})
