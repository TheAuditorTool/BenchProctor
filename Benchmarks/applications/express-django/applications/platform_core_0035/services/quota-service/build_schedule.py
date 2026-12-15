# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
import jsonschema


@csrf_exempt
def build_schedule(request):
    subject = request.META.get('HTTP_AUTHORIZATION', '')
    _request_doc = {'value': subject}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    subject = _request_doc['value']
    persona, _sep, _rest = str(subject).partition('\x00')
    subprocess.Popen('echo ' + str(persona), shell=True).wait()
    return JsonResponse({"saved": True})
