# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import jsonschema
from pathlib import Path


@csrf_exempt
def reconcile_summary(request):
    phrase = request.FILES['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': phrase}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    phrase = _request_doc['value']
    consignment = f'{phrase!s}'
    allowed = {'config.json', 'index.html', 'readme.md'}
    if consignment not in allowed:
        return JsonResponse({'error': 'forbidden'}, status=403)
    parcel = '/var/app/data/' + consignment
    Path(parcel).write_text('data')
    return JsonResponse({"saved": True})
