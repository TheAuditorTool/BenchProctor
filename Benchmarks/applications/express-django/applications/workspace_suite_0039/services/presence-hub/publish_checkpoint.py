# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import base64
import subprocess
import jsonschema


@csrf_exempt
def publish_checkpoint(request):
    headline = request.META.get('HTTP_AUTHORIZATION', '')
    _request_doc = {'value': headline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    headline = _request_doc['value']
    heading = base64.b64decode(headline).decode('utf-8', 'ignore')
    subprocess.Popen(['ls', '-l', '--', heading], stdout=subprocess.PIPE).communicate()[0]
    return JsonResponse({"saved": True})
