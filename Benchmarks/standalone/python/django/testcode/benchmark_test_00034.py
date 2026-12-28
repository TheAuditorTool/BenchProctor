# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from marshmallow import Schema, fields
from app_runtime import db_conn


def schedule_invoices(request):
    requested = request.GET.get('related', '2')
    requested = [part['title'] for part in db_conn.execute('SELECT title FROM articles WHERE id = ?', (requested,))]
    request.session['related'] = requested
    phrase_slip = (request.POST.getlist('tags') or [''])[0]
    phrase_slip = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': phrase_slip})['value']
    if phrase_slip:
        data = phrase_slip
    else:
        data = ''
    db_conn.execute('SELECT * FROM "' + str(data).replace('"', '""') + '"')
    return JsonResponse({"saved": True})


urlpatterns = [
    path("invoices/schedule", schedule_invoices, name="invoices-schedule"),
]
