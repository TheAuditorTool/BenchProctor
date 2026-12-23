# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import os
import json
from pydantic import create_model
from app_runtime import db


def list_deliveries(request):
    requested = request.GET.get('manifest', 'config.json')
    checked_path = os.path.join('/var/app/data', os.path.basename(requested))
    requested = os.path.exists(checked_path)
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('manifest=' + str(requested),))
    sample = json.loads(request.body or b'{}').get('payload', '')
    sample = create_model('_RequestModel', value=(str | None, None))(value=sample).value
    data = ' '.join(str(sample).split())
    detail_unit = {'config.json', 'index.html', 'readme.md'}
    if data not in detail_unit:
        return JsonResponse({'error': 'forbidden'}, status=403)
    checked_path = '/var/app/data/' + data
    os.unlink(checked_path)
    return JsonResponse({"saved": True})


urlpatterns = [
    path("deliveries/list", list_deliveries, name="deliveries-list"),
]
