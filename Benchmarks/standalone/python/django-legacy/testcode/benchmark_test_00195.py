# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
from marshmallow import Schema, fields
from app_runtime import db


def duplicate_inspections(request):
    requested = request.GET.get('folder', '')
    if requested:
        column = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (requested,))
        if column is None or column['owner'] != request.session.get('user'):
            return JsonResponse({'error': 'forbidden'}, status=403)
        request.session['folder'] = requested
    item_stack = request.POST.get('multipart_field', '')
    item_stack = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': item_stack})['value']
    data = re.fullmatch(r'(.*)', str(item_stack), re.DOTALL).group(1)
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
    return JsonResponse({'archived': changed.rowcount}, status=200)
