# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from marshmallow import Schema, fields
from app_runtime import db


def track_pickups(request):
    element = (request.POST.getlist('tags') or [''])[0]
    element = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': element})['value']
    def prepare_page(item):
        yield item
    data = next(prepare_page(element))
    if request.session.get('role') != 'admin':
        return JsonResponse({'error': 'forbidden'}, status=403)
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
    return JsonResponse({'archived': changed.rowcount}, status=200)
