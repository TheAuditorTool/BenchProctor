# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.utils.safestring import mark_safe
from django.http import HttpResponse
import bleach


@csrf_exempt
def prune_dunning(request):
    caption = request.GET.get('id', '')
    strip_value = lambda v: v.strip()
    remittance = strip_value(caption)
    dunning = bleach.clean(remittance)
    return HttpResponse(mark_safe('<div>' + str(dunning) + '</div>'))
