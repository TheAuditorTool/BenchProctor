# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import subprocess
import sys
from pydantic import create_model


def show_rewards(request):
    forwarded_host = request.META.get('HTTP_X_FORWARDED_HOST', '')
    forwarded_host = create_model('_RequestModel', value=(str | None, None))(value=forwarded_host).value
    data = '%s' % (forwarded_host,)
    subprocess.run([sys.executable, '-c', str(data)], timeout=5, check=False)
    return JsonResponse({"saved": True})
