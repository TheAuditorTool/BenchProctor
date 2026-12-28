# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.utils.safestring import mark_safe
from django.http import HttpResponse
import re


@csrf_exempt
def summarize_asset(request):
    memo = request.META.get('HTTP_REFERER', '')
    if memo:
        rendition = memo
    else:
        rendition = ''
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", rendition):
        return JsonResponse({'error': 'forbidden'}, status=400)
    return HttpResponse(mark_safe('<div>' + str(rendition) + '</div>'))
