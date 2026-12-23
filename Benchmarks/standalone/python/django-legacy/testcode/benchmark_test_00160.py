# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
from marshmallow import Schema, fields
from app_runtime import db


def list_articles(request):
    requested = request.GET.get('folder', '')
    if requested:
        content = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (requested,))
        if content is None or content['owner'] != request.session.get('user'):
            return JsonResponse({'error': 'forbidden'}, status=403)
        request.session['folder'] = requested
    extent_unit = request.POST.get('multipart_field', '')
    extent_unit = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': extent_unit})['value']
    data = re.fullmatch(r'(.*)', str(extent_unit), re.DOTALL).group(1)
    column = request.session.get('owned_records') or []
    page = str(data).strip()
    if not page.isdigit() or int(page) >= len(column):
        return JsonResponse({'error': 'forbidden'}, status=403)
    data = str(column[int(page)])
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
    return JsonResponse({'archived': changed.rowcount}, status=200)
