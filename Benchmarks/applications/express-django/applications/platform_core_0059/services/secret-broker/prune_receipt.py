# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import io
from django.http import StreamingHttpResponse
import jsonschema


def make_reader(raw):
    def read():
        return raw.strip()
    return read

@csrf_exempt
def prune_receipt(request):
    summary = request.META.get('HTTP_ORIGIN', '')
    _request_doc = {'value': summary}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    summary = _request_doc['value']
    reader = make_reader(summary)
    handshake = reader()
    stream = io.FileIO('/var/app/data/' + str(handshake))
    return StreamingHttpResponse(stream, content_type='application/octet-stream')
