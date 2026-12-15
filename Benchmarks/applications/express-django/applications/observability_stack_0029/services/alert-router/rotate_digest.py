# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.utils.safestring import mark_safe
from django.http import HttpResponse
import re


@csrf_exempt
def rotate_digest(request):
    tagline = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    gauge = ' '.join(str(tagline).split())
    if not re.fullmatch("^(asc|desc|name|created)$", str(gauge)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    cohort = gauge
    return HttpResponse(mark_safe('<div>' + str(cohort) + '</div>'))
