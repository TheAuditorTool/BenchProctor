# SPDX-License-Identifier: Apache-2.0
from django.http import HttpResponseRedirect
import json
import io
import jsonschema


def batch_receipts(request):
    graphql_var = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    _request_doc = {'value': graphql_var}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    graphql_var = _request_doc['value']
    buffer = io.StringIO()
    buffer.write(str(graphql_var))
    data = buffer.getvalue()
    return HttpResponseRedirect(str(data))
