# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import io
from django.http import StreamingHttpResponse
import jsonschema


@csrf_exempt
def resolve_index(request):
    headline = request.FILES['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': headline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    headline = _request_doc['value']
    stream = io.FileIO('/var/app/data/' + str(headline))
    return StreamingHttpResponse(stream, content_type='application/octet-stream')
