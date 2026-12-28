# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import re
import subprocess
from marshmallow import Schema, fields


def show_terms(request):
    listing = request.META.get('HTTP_USER_AGENT', '')
    listing = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': listing})['value']
    data = '%s' % str(listing)
    if not re.fullmatch("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    subprocess.check_output('ls -l -- ' + str(data), shell=True)
    return JsonResponse({"saved": True})


urlpatterns = [
    path("terms/show", show_terms, name="terms-show"),
]
