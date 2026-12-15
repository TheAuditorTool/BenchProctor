# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import sys
from pydantic import create_model


def rank_customers(request):
    upload_name = request.FILES['upload'].name
    upload_name = create_model('_RequestModel', value=(str | None, None))(value=upload_name).value
    def normalize(value):
        return value.strip()
    data = normalize(upload_name)
    print('user action: ' + str(data), file=sys.stderr)
    return JsonResponse({"saved": True})
