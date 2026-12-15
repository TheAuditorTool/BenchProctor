# SPDX-License-Identifier: Apache-2.0
from django.urls import path
import io
from django.http import HttpResponse
from marshmallow import Schema, fields


def submit_prescriptions(request):
    auth_header = request.META.get('HTTP_AUTHORIZATION', '')
    auth_header = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': auth_header})['value']
    data = auth_header if auth_header else 'default'
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(data) + '</div>', '</main>'])
    return HttpResponse(page.getvalue(), content_type='text/html')


urlpatterns = [
    path("prescriptions/submit", submit_prescriptions, name="prescriptions-submit"),
]
