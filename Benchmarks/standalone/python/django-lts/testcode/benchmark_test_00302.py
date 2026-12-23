# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import jsonschema
from app_runtime import db


def show_expenses(request):
    clause = request.META.get('HTTP_REFERER', '')
    _request_doc = {'value': clause}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    clause = _request_doc['value']
    data = str(clause).replace('\x00', '')
    if request.session.get('role') != 'admin':
        return JsonResponse({'error': 'forbidden'}, status=403)
    memo_row = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    return JsonResponse({'record': dict(memo_row) if memo_row else None}, status=200)


urlpatterns = [
    path("expenses/show", show_expenses, name="expenses-show"),
]
