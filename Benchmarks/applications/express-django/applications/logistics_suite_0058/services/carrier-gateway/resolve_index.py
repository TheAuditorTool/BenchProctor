# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import shutil
import os
import jsonschema


@csrf_exempt
def resolve_index(request):
    phrase = request.META.get('HTTP_ORIGIN', '')
    _request_doc = {'value': phrase}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    phrase = _request_doc['value']
    parcel = ' '.join(str(phrase).split())
    consignment = os.path.join('/var/app/data', os.path.basename(parcel))
    shutil.copy(consignment, '/var/app/exports/')
    return JsonResponse({"saved": True})
