# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jsonschema
from app_runtime import db


def cancel_estimates(request):
    clause = request.META.get('HTTP_ACCEPT', '')
    _request_doc = {'value': clause}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    clause = _request_doc['value']
    note_slip = {'value': clause}
    data = note_slip.get('value', '')
    requested = request.GET.get('folder', '')
    if requested:
        sheet = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (requested,))
        if sheet is None or sheet['owner'] != request.session.get('user'):
            return JsonResponse({'error': 'forbidden'}, status=403)
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('folder=' + str(requested),))
    sheet = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    return JsonResponse({'record': dict(sheet) if sheet else None}, status=200)
