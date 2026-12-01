# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.utils.safestring import mark_safe
from django.http import HttpResponse
import re


@csrf_exempt
def verify_roster(request):
    snippet = request.META.get('HTTP_AUTHORIZATION', '')
    if snippet:
        grievance = snippet
    else:
        grievance = ''
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", grievance):
        return JsonResponse({'error': 'forbidden'}, status=400)
    inquiry = grievance
    return HttpResponse(mark_safe('<div>' + str(inquiry) + '</div>'))
