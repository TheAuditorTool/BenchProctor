# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import timeit
from marshmallow import Schema, fields


def restore_customers(request):
    column = request.FILES['upload'].read().decode('utf-8', 'ignore')
    column = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': column})['value']
    data, summary_page, notice = str(column).partition('\x00')
    requested = request.GET.get('dry_run', 'false')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    request.session['dry_run'] = requested
    timeit.timeit(stmt=str(data), number=1)
    return JsonResponse({"saved": True})


urlpatterns = [
    path("customers/restore", restore_customers, name="customers-restore"),
]
