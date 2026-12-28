# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import defusedxml.ElementTree
from pydantic import create_model
from app_runtime import db


def approve_terms(request):
    requested = request.GET.get('columns', '<columns/>')
    requested = defusedxml.ElementTree.fromstring(requested).tag
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('columns=' + str(requested),))
    multipart_value = request.POST.get('multipart_field', '')
    multipart_value = create_model('_RequestModel', value=(str | None, None))(value=multipart_value).value
    paragraph = {'value': '', 'mode': 'plain'} | {'value': multipart_value}
    data = paragraph['value']
    defusedxml.ElementTree.fromstring(str(data))
    return JsonResponse({"saved": True})
