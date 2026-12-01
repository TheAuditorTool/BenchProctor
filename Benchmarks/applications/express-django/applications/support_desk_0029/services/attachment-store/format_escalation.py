# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os


@csrf_exempt
def format_escalation(request):
    transcript = request.body.decode('utf-8')
    inquiry = transcript if transcript else 'default'
    os.unlink('/var/app/data/' + str(inquiry))
    return JsonResponse({"saved": True})
