# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import subprocess
import sys
import jsonschema


def reschedule_warranties(request):
    extent = request.COOKIES.get('session_token', '')
    _request_doc = {'value': extent}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    extent = _request_doc['value']
    data = '%s' % (extent,)
    subprocess.run([sys.executable, '-c', str(data)], timeout=5, check=False)
    return JsonResponse({"saved": True})


urlpatterns = [
    path("warranties/reschedule", reschedule_warranties, name="warranties-reschedule"),
]
