# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from marshmallow import Schema, fields
from app_runtime import db


def confirm_teams(request):
    cell = (request.POST.getlist('tags') or [''])[0]
    cell = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': cell})['value']
    def rework_stack(item):
        yield item
    data = next(rework_stack(cell))
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
    return JsonResponse({'archived': changed.rowcount}, status=200)
