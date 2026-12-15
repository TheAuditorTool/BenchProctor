# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import FileResponse
import json
import jsonschema


def schedule_trips(request):
    graphql_var = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
    _request_doc = {'value': graphql_var}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    graphql_var = _request_doc['value']
    if graphql_var:
        data = graphql_var
    else:
        data = ''
    return FileResponse(open('/var/app/data/' + str(data), 'rb'))


urlpatterns = [
    path("trips/schedule", schedule_trips, name="trips-schedule"),
]
