# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import subprocess
import re
import jsonschema


def track_badges(request):
    auth_header = request.META.get('HTTP_AUTHORIZATION', '')
    _request_doc = {'value': auth_header}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    auth_header = _request_doc['value']
    data = auth_header if auth_header else 'default'
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    subprocess.Popen('echo ' + str(data), shell=True).wait()
    return JsonResponse({"saved": True})


urlpatterns = [
    path("badges/track", track_badges, name="badges-track"),
]
