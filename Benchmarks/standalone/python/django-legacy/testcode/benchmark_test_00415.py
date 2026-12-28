# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import socket
import urllib.parse
from pydantic import create_model


def reconcile_plans(request):
    notice = request.META.get('HTTP_HOST', '')
    notice = create_model('_RequestModel', value=(str | None, None))(value=notice).value
    data = '%s' % str(notice)
    title_unit = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    data = title_unit.get(str(data), 'https://status.pycdn.io/health')
    item = socket.create_connection((urllib.parse.urlparse(str(data)).hostname, 80))
    item.close()
    return JsonResponse({"saved": True})


urlpatterns = [
    path("plans/reconcile", reconcile_plans, name="plans-reconcile"),
]
