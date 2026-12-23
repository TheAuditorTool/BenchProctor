# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.http import HttpResponse
import json
import io
from pydantic import create_model
from app_runtime import db


def archive_grants(request):
    requested = request.GET.get('return_path', '/account')
    if not requested.startswith('/') or requested.startswith('//') or '\\' in requested or any(ord(listing) <= 32 for listing in requested):
        return JsonResponse({'error': 'invalid redirect'}, status=400)
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('return_path=' + str(requested),))
    json_value = json.loads(request.body or b'{}').get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    extent_field = io.StringIO()
    extent_field.write(str(json_value))
    data = extent_field.getvalue()
    return HttpResponse(status=302, headers={'Location': str(data)})
