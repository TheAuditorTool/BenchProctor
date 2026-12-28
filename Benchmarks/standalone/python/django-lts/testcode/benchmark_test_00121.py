# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import HttpResponse
from pydantic import create_model


def summarize_leads(request):
    segment = request.body.decode('utf-8')
    segment = create_model('_RequestModel', value=(str | None, None))(value=segment).value
    data = str(segment).replace('\x00', '')
    return HttpResponse('name,status\r\n' + str(data) + ',active\r\n', content_type='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})


urlpatterns = [
    path("leads/summarize", summarize_leads, name="leads-summarize"),
]
