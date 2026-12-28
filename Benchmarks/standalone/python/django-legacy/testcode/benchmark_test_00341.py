# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import os
from django.http import FileResponse
from marshmallow import Schema, fields


def reschedule_timesheets(request):
    page = request.META.get('HTTP_HOST', '')
    page = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': page})['value']
    data = str(page).replace('\x00', '')
    record_id = int(str(data))
    if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
        return JsonResponse({'error': 'not found'}, status=404)
    return FileResponse(open(f'/var/app/documents/{record_id}.pdf', 'rb'), content_type='application/pdf')


urlpatterns = [
    path("timesheets/reschedule", reschedule_timesheets, name="timesheets-reschedule"),
]
