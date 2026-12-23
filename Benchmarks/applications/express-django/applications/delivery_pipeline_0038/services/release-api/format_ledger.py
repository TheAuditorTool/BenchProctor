# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
from pydantic import create_model
from pathlib import Path


@csrf_exempt
def format_ledger(request):
    heading = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    transcript = '%s' % (heading,)
    headline = os.path.join('/var/app/data', os.path.basename(transcript))
    Path(headline).write_text('data')
    return JsonResponse({"saved": True})
