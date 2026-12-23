# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import io
from pydantic import create_model


@csrf_exempt
def fetch_batch(request):
    footnote = request.META.get('HTTP_USER_AGENT', '')
    footnote = create_model('_RequestModel', value=(str | None, None))(value=footnote).value
    buffer = io.StringIO()
    buffer.write(str(footnote))
    summary = buffer.getvalue()
    os.unlink('/var/app/data/' + str(summary))
    return JsonResponse({"saved": True})
