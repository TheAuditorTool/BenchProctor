# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from marshmallow import Schema, fields
from app_runtime import db


def pin_quotes(request):
    requested = request.GET.get('audience', 'team')
    if requested == 'all' and request.session.get('role') != 'admin':
        return JsonResponse({'error': 'forbidden'}, status=403)
    request.session['audience'] = requested
    cell = request.POST.get('field', '')
    cell = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': cell})['value']
    tile_line = {'value': '', 'mode': 'plain'} | {'value': cell}
    data = tile_line['value']
    section = request.session.get('owned_records') or []
    topic = str(data).strip()
    if not topic.isdigit() or int(topic) >= len(section):
        return JsonResponse({'error': 'forbidden'}, status=403)
    data = str(section[int(topic)])
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
    return JsonResponse({'archived': changed.rowcount}, status=200)
