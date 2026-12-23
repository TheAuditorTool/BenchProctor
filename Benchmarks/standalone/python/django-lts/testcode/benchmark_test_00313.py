# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import timeit
import jsonschema


def hold_leads(request):
    subject = request.FILES['upload'].name
    _request_doc = {'value': subject}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    subject = _request_doc['value']
    data = '{}'.format(subject)
    requested = request.GET.get('archived', 'false')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    request.session['archived'] = requested
    timeit.timeit(stmt=str(data), number=1)
    return JsonResponse({"saved": True})
