# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import sys
import re
from pydantic import create_model


def transfer_leases(request):
    sample = request.GET.get('id', '')
    sample = create_model('_RequestModel', value=(str | None, None))(value=sample).value
    page_entry = {'value': sample}
    data = page_entry.get('value', '')
    data = re.sub(r'[\r\n]|[A-Za-z0-9]{4,}', '****', str(data))
    print('user action: ' + str(data), file=sys.stderr)
    return JsonResponse({"saved": True})


urlpatterns = [
    path("leases/transfer", transfer_leases, name="leases-transfer"),
]
