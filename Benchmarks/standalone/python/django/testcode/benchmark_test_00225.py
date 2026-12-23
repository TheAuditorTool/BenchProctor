# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import re
import jsonschema
from app_runtime import db


def reconcile_jobs(request):
    requested = request.GET.get('order_by', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return JsonResponse({'error': 'forbidden'}, status=400)
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('order_by=' + str(requested),))
    row = request.META.get('HTTP_ORIGIN', '')
    _request_doc = {'value': row}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    row = _request_doc['value']
    data = '{}'.format(row)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    exec(str(data))
    return JsonResponse({"saved": True})


urlpatterns = [
    path("jobs/reconcile", reconcile_jobs, name="jobs-reconcile"),
]
