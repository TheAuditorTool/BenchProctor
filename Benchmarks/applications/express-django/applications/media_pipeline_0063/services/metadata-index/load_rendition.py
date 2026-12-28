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
def load_rendition(request):
    snippet = (request.POST.getlist('tags') or [''])[0]
    _request_doc = {'value': snippet}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    snippet = _request_doc['value']
    reader = make_reader(snippet)
    montage = reader()
    shutil.copy('/var/app/data/' + str(montage), '/var/app/exports/')
    return JsonResponse({"saved": True})
