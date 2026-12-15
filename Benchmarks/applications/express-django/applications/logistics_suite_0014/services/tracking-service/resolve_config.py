# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import io
from django.http import StreamingHttpResponse
import re
import jsonschema


@csrf_exempt
def resolve_config(request):
    transcript = request.POST.get('field', '')
    _request_doc = {'value': transcript}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    transcript = _request_doc['value']
    if transcript:
        parcel = transcript
    else:
        parcel = ''
    if not re.fullmatch("^(asc|desc|name|created)$", str(parcel)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    consignment = parcel
    stream = io.FileIO('/var/app/data/' + str(consignment))
    return StreamingHttpResponse(stream, content_type='application/octet-stream')
