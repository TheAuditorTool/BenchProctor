# SPDX-License-Identifier: Apache-2.0
from django.http import FileResponse
import json
import jsonschema


def reassign_appointments(request):
    graphql_var = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    _request_doc = {'value': graphql_var}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    graphql_var = _request_doc['value']
    data = '%s' % str(graphql_var)
    return FileResponse(open('/var/app/data/' + str(data), 'rb'))
