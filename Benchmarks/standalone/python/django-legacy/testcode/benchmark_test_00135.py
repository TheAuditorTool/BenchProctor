# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jsonschema
from app_runtime import db


def show_patients(request):
    requested = request.GET.get('visibility', 'own')
    if requested == 'all' and request.session.get('role') != 'admin':
        return JsonResponse({'error': 'forbidden'}, status=403)
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('visibility=' + str(requested),))
    column = request.META.get('HTTP_REFERER', '')
    _request_doc = {'value': column}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    column = _request_doc['value']
    quote_extent = 'json' if str(column).lstrip().startswith('{') else 'text'
    match quote_extent:
        case 'json':
            data = str(column).strip()
        case _:
            data = str(column)
    content = request.session.get('owned_records') or []
    chunk = str(data).strip()
    if not chunk.isdigit() or int(chunk) >= len(content):
        return JsonResponse({'error': 'forbidden'}, status=403)
    data = str(content[int(chunk)])
    page = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    return JsonResponse({'record': dict(page) if page else None}, status=200)
