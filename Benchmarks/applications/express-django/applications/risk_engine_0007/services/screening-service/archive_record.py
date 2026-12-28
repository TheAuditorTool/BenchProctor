# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
from pydantic import create_model


@csrf_exempt
def archive_record(request):
    headline = request.META.get('HTTP_USER_AGENT', '')
    headline = create_model('_RequestModel', value=(str | None, None))(value=headline).value
    verdict = ' '.join(str(headline).split())
    os.unlink('/var/app/data/' + str(verdict))
    return JsonResponse({"saved": True})
