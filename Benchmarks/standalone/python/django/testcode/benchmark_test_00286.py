# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import io
import json
import defusedxml.ElementTree
from pydantic import create_model
from app_runtime import db


def transfer_quotes(request):
    requested = request.GET.get('widgets', '<widgets/>')
    requested = defusedxml.ElementTree.fromstring(requested).tag
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('widgets=' + str(requested),))
    json_value = json.loads(request.body or b'{}').get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    data = f'{json_value!s}'
    entry = defusedxml.ElementTree.parse(io.BytesIO(str(data).encode()))
    return JsonResponse({'root': entry.getroot().tag}, status=200)
