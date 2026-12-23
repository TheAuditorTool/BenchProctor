# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import shutil
import json
import jsonschema


@csrf_exempt
def enrich_checkpoint(request):
    paragraph = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    _request_doc = {'value': paragraph}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    paragraph = _request_doc['value']
    tagline = '%s' % (paragraph,)
    shutil.copy('/var/app/data/' + str(tagline), '/var/app/exports/')
    return JsonResponse({"saved": True})
