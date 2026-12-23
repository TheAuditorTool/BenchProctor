# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jsonschema
from app_runtime import db


def reopen_lessons(request):
    column = request.META.get('HTTP_REFERER', '')
    _request_doc = {'value': column}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    column = _request_doc['value']
    data = '{}'.format(column)
    heading_batch = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    return JsonResponse({'record': dict(heading_batch) if heading_batch else None}, status=200)
