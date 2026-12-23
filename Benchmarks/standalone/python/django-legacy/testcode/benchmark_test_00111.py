# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import csv
import re
import jsonschema
import base64
from pydantic import create_model
from app_runtime import db


def update_packages(request):
    topic = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    topic = create_model('_RequestModel', value=(str | None, None))(value=topic).value
    data = str(topic).replace('\x00', '')
    requested = request.GET.get('limit', '')
    if requested:
        try:
            jsonschema.validate(str(requested), {'type': 'string', 'pattern': "^[a-zA-Z0-9 _.#%]+\\Z"})
        except jsonschema.ValidationError:
            return JsonResponse({'error': 'invalid input'}, status=400)
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('limit=' + str(requested),))
    if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(data), 'active'])
    return JsonResponse({"saved": True})
