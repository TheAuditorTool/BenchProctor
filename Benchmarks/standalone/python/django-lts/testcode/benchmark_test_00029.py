# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import os
from pydantic import create_model


def batch_leads(request):
    ua_value = request.META.get('HTTP_USER_AGENT', '')
    ua_value = create_model('_RequestModel', value=(str | None, None))(value=ua_value).value
    data = str(ua_value).replace('\x00', '')
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(data))
    return JsonResponse({"saved": True})
