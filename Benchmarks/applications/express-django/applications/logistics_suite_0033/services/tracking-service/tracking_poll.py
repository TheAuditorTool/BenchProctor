# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import io
from django.http import StreamingHttpResponse
import re
import json
import jsonschema


@csrf_exempt
def poll_tracking(request):
    wording = json.loads(request.body or b'{}').get("shipping_payload", "")
    _request_doc = {'value': wording}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    wording = _request_doc['value']
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", wording):
        return JsonResponse({'error': 'forbidden'}, status=400)
    stream = io.FileIO('/var/app/data/' + str(wording))
    return StreamingHttpResponse(stream, content_type='application/octet-stream')
