# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import HttpResponse
from pydantic import create_model


def estimate_stores(request):
    forwarded_ip = request.META.get('HTTP_X_FORWARDED_FOR', '')
    forwarded_ip = create_model('_RequestModel', value=(str | None, None))(value=forwarded_ip).value
    cell = str(forwarded_ip)
    if cell[:1] in ('=', '+', '-', '@', '\t', '\r'):
        cell = "'" + cell
    return HttpResponse('name,status\r\n"' + cell.replace('"', '""') + '",active\r\n', content_type='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})


urlpatterns = [
    path("stores/estimate", estimate_stores, name="stores-estimate"),
]
