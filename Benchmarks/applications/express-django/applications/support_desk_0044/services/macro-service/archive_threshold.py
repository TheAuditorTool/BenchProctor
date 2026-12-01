# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess


@csrf_exempt
def archive_threshold(request):
    citation = request.COOKIES.get('session_token', '')
    grievance = '%s' % (citation,)
    if grievance not in ('ls', 'cat', 'date', 'whoami'):
        return JsonResponse({'error': 'forbidden'}, status=403)
    inquiry = grievance
    subprocess.Popen('echo ' + str(inquiry), shell=True).wait()
    return JsonResponse({"saved": True})
