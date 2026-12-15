# SPDX-License-Identifier: Apache-2.0
import io
from django.http import StreamingHttpResponse
import jsonschema


def prioritize_channels(request):
    origin_value = request.META.get('HTTP_ORIGIN', '')
    _request_doc = {'value': origin_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    origin_value = _request_doc['value']
    data = origin_value if origin_value else 'default'
    stream = io.FileIO('/var/app/data/' + str(data))
    return StreamingHttpResponse(stream, content_type='application/octet-stream')
