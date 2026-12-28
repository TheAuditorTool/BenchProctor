# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import jsonschema
from app_runtime import db


def create_proposals(request):
    requested = request.GET.get('task', 'whoami')
    if requested not in ('ls', 'cat', 'date', 'whoami'):
        return JsonResponse({'error': 'forbidden'}, status=403)
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('task=' + str(requested),))
    segment = request.META.get('HTTP_X_FORWARDED_HOST', '')
    _request_doc = {'value': segment}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    segment = _request_doc['value']
    data = '{}'.format(segment)
    os.spawnl(os.P_WAIT, '/bin/ls', 'ls', '-l', '--', data)
    return JsonResponse({"saved": True})
