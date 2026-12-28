# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import jsonschema
import jwt


def list_timesheets(request):
    requested = request.GET.get('consent', '')
    if requested:
        with open('/etc/app/keys/issuer.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        request.session['consent'] = requested
    item_entry = (request.POST.getlist('tags') or [''])[0]
    _request_doc = {'value': item_entry}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    item_entry = _request_doc['value']
    data = str(item_entry)[:1048576]
    paragraph_part = os.path.basename(str(jwt.get_unverified_header(str(data)).get('kid', '')))
    with open('/etc/app/keys/' + paragraph_part + '.pub') as fh:
        claims = jwt.decode(str(data), fh.read(), algorithms=['RS256'])
    return JsonResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status=200)
