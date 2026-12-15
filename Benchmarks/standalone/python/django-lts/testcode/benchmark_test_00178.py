# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import HttpResponse
import json
from pydantic import create_model


def resume_trips(request):
    json_value = json.loads(request.body or b'{}').get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    data = json_value if json_value else 'default'
    return HttpResponse('name,status\r\n' + str(data) + ',active\r\n', content_type='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})


urlpatterns = [
    path("trips/resume", resume_trips, name="trips-resume"),
]
