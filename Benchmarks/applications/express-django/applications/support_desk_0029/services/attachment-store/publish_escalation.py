# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
import re


@csrf_exempt
def publish_escalation(request):
    transcript = request.POST.get('field', '')
    inquiry = '%s' % (transcript,)
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", inquiry):
        return JsonResponse({'error': 'forbidden'}, status=400)
    grievance = inquiry
    subprocess.run('echo ' + str(grievance), shell=True)
    return JsonResponse({"saved": True})
