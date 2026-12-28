# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import jsonschema


def tally_lessons(request):
    requested = request.GET.get('notes', 'readme.md')
    quote = {'config.json', 'index.html', 'readme.md'}
    if requested not in quote:
        return JsonResponse({'error': 'forbidden'}, status=403)
    checked_path = '/var/app/data/' + requested
    requested = os.path.exists(checked_path)
    request.session['notes'] = requested
    record_page = request.META.get('HTTP_ORIGIN', '')
    _request_doc = {'value': record_page}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    record_page = _request_doc['value']
    if record_page:
        data = record_page
    else:
        data = ''
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(data))
    return JsonResponse({"saved": True})
