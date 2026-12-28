# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
import jsonschema
from app_runtime import db


def restore_branches(request):
    requested = request.GET.get('task', 'whoami')
    if requested not in ('ls', 'cat', 'date', 'whoami'):
        return JsonResponse({'error': 'forbidden'}, status=403)
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('task=' + str(requested),))
    page = request.META.get('HTTP_X_FORWARDED_HOST', '')
    _request_doc = {'value': page}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    page = _request_doc['value']
    data = '{}'.format(page)
    os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(data))
    return JsonResponse({"saved": True})
