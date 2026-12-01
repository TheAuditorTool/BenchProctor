# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.utils.safestring import mark_safe
from django.http import HttpResponse


@csrf_exempt
def format_bundle(request):
    snippet = request.META.get('HTTP_X_FORWARDED_FOR', '')
    return HttpResponse(mark_safe('<div>' + str(snippet) + '</div>'))
