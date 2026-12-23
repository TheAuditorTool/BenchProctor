# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import jsonschema
from app_runtime import db


def rank_branches(request):
    memo = request.META.get('HTTP_REFERER', '')
    _request_doc = {'value': memo}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    memo = _request_doc['value']
    data = '{}'.format(memo)
    block_sheet = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    if block_sheet is None or block_sheet['owner'] != request.session.get('user'):
        return JsonResponse({'error': 'forbidden'}, status=403)
    return JsonResponse({'record': dict(block_sheet) if block_sheet else None}, status=200)


urlpatterns = [
    path("branches/rank", rank_branches, name="branches-rank"),
]
