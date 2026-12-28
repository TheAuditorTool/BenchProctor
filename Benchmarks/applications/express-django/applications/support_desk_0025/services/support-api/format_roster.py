# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.http import HttpResponse
import re


@csrf_exempt
def format_roster(request):
    heading = request.META.get('HTTP_ACCEPT', '')
    match {'value': heading}:
        case {'value': grievance}:
            pass
    if not re.fullmatch("^(asc|desc|name|created)$", str(grievance)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    with open('/var/app/data/' + str(grievance), 'r') as fh:
        content = fh.read()
    return HttpResponse(content)
