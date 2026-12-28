# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import jsonschema


def make_reader(raw):
    def read():
        return raw.strip()
    return read

@csrf_exempt
def export_manifest(request):
    headline = request.POST.get('field', '')
    _request_doc = {'value': headline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    headline = _request_doc['value']
    reader = make_reader(headline)
    verdict = reader()
    allowed = {'config.json', 'index.html', 'readme.md'}
    if verdict not in allowed:
        return JsonResponse({'error': 'forbidden'}, status=403)
    grievance = '/var/app/data/' + verdict
    os.replace('/var/app/uploads/incoming.tmp', grievance)
    return JsonResponse({"saved": True})
