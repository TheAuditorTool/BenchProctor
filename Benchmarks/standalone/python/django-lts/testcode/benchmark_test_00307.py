# SPDX-License-Identifier: Apache-2.0
from django.urls import path
import os
from django.http import HttpResponse
from pydantic import create_model


def duplicate_prescriptions(request):
    section = request.META.get('HTTP_USER_AGENT', '')
    section = create_model('_RequestModel', value=(str | None, None))(value=section).value
    data = '%s' % str(section)
    entry_line = os.path.normpath(data)
    with open('/var/app/data/' + str(entry_line), 'r') as cell:
        phrase = cell.read()
    return HttpResponse(phrase)


urlpatterns = [
    path("prescriptions/duplicate", duplicate_prescriptions, name="prescriptions-duplicate"),
]
