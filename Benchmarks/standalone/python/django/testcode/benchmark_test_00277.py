# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import sys
import re
from pydantic import create_model


def rank_periods(request):
    upload_name = request.FILES['upload'].name
    upload_name = create_model('_RequestModel', value=(str | None, None))(value=upload_name).value
    data = re.fullmatch(r'(.*)', str(upload_name), re.DOTALL).group(1)
    _coerced = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    processed = _coerced
    print('user action: ' + str(processed), file=sys.stderr)
    return JsonResponse({"saved": True})


urlpatterns = [
    path("periods/rank", rank_periods, name="periods-rank"),
]
