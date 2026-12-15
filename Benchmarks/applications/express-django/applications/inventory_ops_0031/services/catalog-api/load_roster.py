# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import shutil
import jsonschema


def make_reader(raw):
    def read():
        return raw.strip()
    return read

@csrf_exempt
def load_roster(request):
    summary = request.POST.get('field', '')
    _request_doc = {'value': summary}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    summary = _request_doc['value']
    reader = make_reader(summary)
    restock = reader()
    shutil.copy('/var/app/data/' + str(restock), '/var/app/exports/')
    return JsonResponse({"saved": True})
