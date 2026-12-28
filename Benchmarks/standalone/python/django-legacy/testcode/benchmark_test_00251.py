# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import os
import jsonschema


def lock_drivers(request):
    requested = request.GET.get('notes', 'readme.md')
    field = {'config.json', 'index.html', 'readme.md'}
    if requested not in field:
        return JsonResponse({'error': 'forbidden'}, status=403)
    checked_path = '/var/app/data/' + requested
    requested = os.path.exists(checked_path)
    request.session['notes'] = requested
    record_strip = request.META.get('HTTP_ORIGIN', '')
    _request_doc = {'value': record_strip}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    record_strip = _request_doc['value']
    if record_strip:
        data = record_strip
    else:
        data = ''
    sentence_slip = '/var/app/data'
    checked_path = os.path.realpath(os.path.join(sentence_slip, data))
    if not checked_path.startswith(sentence_slip + os.sep):
        return JsonResponse({'error': 'forbidden'}, status=403)
    os.replace('/var/app/uploads/incoming.tmp', checked_path)
    return JsonResponse({"saved": True})


urlpatterns = [
    path("drivers/lock", lock_drivers, name="drivers-lock"),
]
