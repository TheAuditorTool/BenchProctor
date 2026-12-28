# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jsonschema
from app_runtime import db


def schedule_projects(request):
    snapshot = request.META.get('HTTP_ACCEPT', '')
    content_piece = {'value': snapshot}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(content_piece)
    snapshot = content_piece['value']
    match {'value': snapshot}:
        case {'value': data}:
            pass
    title = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    if title is None or title['owner'] != request.session.get('user'):
        return JsonResponse({'error': 'forbidden'}, status=403)
    return JsonResponse({'record': dict(title) if title else None}, status=200)
