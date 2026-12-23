# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
from pydantic import create_model


@csrf_exempt
def normalize_summary(request):
    headline = request.FILES['upload'].read().decode('utf-8', 'ignore')
    headline = create_model('_RequestModel', value=(str | None, None))(value=headline).value
    strip_value = lambda v: v.strip()
    tagline = strip_value(headline)
    subprocess.Popen(['ls', '-l', '--', tagline], stdout=subprocess.PIPE).communicate()[0]
    return JsonResponse({"saved": True})
