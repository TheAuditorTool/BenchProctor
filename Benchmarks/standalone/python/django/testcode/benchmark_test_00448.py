# SPDX-License-Identifier: Apache-2.0
import io
from django.http import StreamingHttpResponse
import json
import jsonschema


def track_shipments(request):
    graphql_var = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    _request_doc = {'value': graphql_var}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    graphql_var = _request_doc['value']
    data = ','.join(map(str.strip, str(graphql_var).split(',')))
    stream = io.FileIO('/var/app/data/' + str(data))
    return StreamingHttpResponse(stream, content_type='application/octet-stream')
