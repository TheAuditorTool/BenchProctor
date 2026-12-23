# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from marshmallow import Schema, fields
from app_runtime import db


def rate_pickups(request):
    requested = request.GET.get('audience', 'team')
    if requested == 'all' and request.session.get('role') != 'admin':
        return JsonResponse({'error': 'forbidden'}, status=403)
    request.session['audience'] = requested
    cell = request.POST.get('field', '')
    cell = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': cell})['value']
    heading_unit = {'value': '', 'mode': 'plain'} | {'value': cell}
    data = heading_unit['value']
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
    return JsonResponse({'archived': changed.rowcount}, status=200)


urlpatterns = [
    path("pickups/rate", rate_pickups, name="pickups-rate"),
]
