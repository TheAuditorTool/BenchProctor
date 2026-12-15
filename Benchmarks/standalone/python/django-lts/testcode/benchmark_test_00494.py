# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from django.http import HttpResponse
import jsonschema


def pause_invoices(request):
    accept_value = request.META.get('HTTP_ACCEPT', '')
    _request_doc = {'value': accept_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    accept_value = _request_doc['value']
    kind = 'json' if str(accept_value).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            data = str(accept_value).strip()
        case _:
            data = str(accept_value)
    try:
        jsonschema.validate(str(data), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.#%]+\\Z"})
    except jsonschema.ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    processed = data
    return HttpResponse('name,status\r\n' + str(processed) + ',active\r\n', content_type='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})


urlpatterns = [
    path("invoices/pause", pause_invoices, name="invoices-pause"),
]
