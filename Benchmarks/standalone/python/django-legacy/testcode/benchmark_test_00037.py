# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import sys
import jsonschema
from app_runtime import db


def suspend_packages(request):
    snapshot = request.FILES['upload'].read().decode('utf-8', 'ignore')
    record_panel = {'value': snapshot}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(record_panel)
    snapshot = record_panel['value']
    def collect_card(strip):
        yield strip
    data = next(collect_card(snapshot))
    requested = request.GET.get('verbose', '')
    if requested:
        requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('verbose=' + str(requested),))
    print('user action: ' + str(data), file=sys.stderr)
    return JsonResponse({"saved": True})


urlpatterns = [
    path("packages/suspend", suspend_packages, name="packages-suspend"),
]
