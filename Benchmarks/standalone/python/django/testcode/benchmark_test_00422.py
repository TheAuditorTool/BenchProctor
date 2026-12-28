# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import jsonschema


def track_fleets(request):
    requested = request.GET.get('manifest', 'config.json')
    checked_path = os.path.join('/var/app/data', os.path.basename(requested))
    requested = os.path.exists(checked_path)
    request.session['manifest'] = requested
    piece = (request.POST.getlist('tags') or [''])[0]
    _request_doc = {'value': piece}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    piece = _request_doc['value']
    data = '{}'.format(piece)
    os.unlink('/var/app/data/' + str(data))
    return JsonResponse({"saved": True})
