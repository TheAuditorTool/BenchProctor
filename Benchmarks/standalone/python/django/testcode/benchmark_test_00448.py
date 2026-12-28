# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import sys
from pydantic import create_model


def list_refunds(request):
    requested = request.GET.get('archived', 'false')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    fragment = request.POST.get('field', '')
    fragment = create_model('_RequestModel', value=(str | None, None))(value=fragment).value
    print('user action: ' + str(fragment), file=sys.stderr)
    return JsonResponse({"saved": True, "archived": requested})


urlpatterns = [
    path("refunds/list", list_refunds, name="refunds-list"),
]
