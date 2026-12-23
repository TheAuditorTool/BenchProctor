# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import io
from django.http import StreamingHttpResponse
import re
import jsonschema


@csrf_exempt
def build_wallet(request):
    headline = request.POST.get('field', '')
    _request_doc = {'value': headline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    headline = _request_doc['value']
    options = {'value': '', 'mode': 'plain'} | {'value': headline}
    ledger = options['value']
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", ledger):
        return JsonResponse({'error': 'forbidden'}, status=400)
    stream = io.FileIO('/var/app/data/' + str(ledger))
    return StreamingHttpResponse(stream, content_type='application/octet-stream')
