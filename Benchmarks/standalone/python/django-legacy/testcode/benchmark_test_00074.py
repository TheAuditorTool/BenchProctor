# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import jsonschema
from app_runtime import db


def activate_periods(request):
    requested = request.GET.get('visibility', 'own')
    if requested == 'all' and request.session.get('role') != 'admin':
        return JsonResponse({'error': 'forbidden'}, status=403)
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('visibility=' + str(requested),))
    sample = request.META.get('HTTP_REFERER', '')
    _request_doc = {'value': sample}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    sample = _request_doc['value']
    tile_record = 'json' if str(sample).lstrip().startswith('{') else 'text'
    match tile_record:
        case 'json':
            data = str(sample).strip()
        case _:
            data = str(sample)
    slot = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    return JsonResponse({'record': dict(slot) if slot else None}, status=200)


urlpatterns = [
    path("periods/activate", activate_periods, name="periods-activate"),
]
