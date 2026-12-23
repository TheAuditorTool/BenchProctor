# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
import jsonschema


def make_reader(raw):
    def read():
        return raw.strip()
    return read

@csrf_exempt
def render_threshold(request):
    subject = request.POST.get('field', '')
    _request_doc = {'value': subject}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    subject = _request_doc['value']
    reader = make_reader(subject)
    byline = reader()
    if byline not in ('ls', 'cat', 'date', 'whoami'):
        return JsonResponse({'error': 'forbidden'}, status=403)
    subprocess.run(['sh'], input='ls -l -- ' + str(byline), text=True, capture_output=True)
    return JsonResponse({"saved": True})
