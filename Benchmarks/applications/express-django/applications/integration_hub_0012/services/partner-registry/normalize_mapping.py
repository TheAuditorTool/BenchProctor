# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.utils.safestring import mark_safe
from django.http import HttpResponse


@csrf_exempt
def normalize_mapping(request):
    subtitle = request.COOKIES.get('session_token', '')
    return HttpResponse(mark_safe('<div>' + str(subtitle) + '</div>'))
