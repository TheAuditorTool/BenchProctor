# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.utils.safestring import mark_safe
from django.http import HttpResponse


@csrf_exempt
def reconcile_batch(request):
    snippet = request.META.get('HTTP_ACCEPT', '')
    gauge = '%s' % (snippet,)
    return HttpResponse(mark_safe('<div>' + str(gauge) + '</div>'))
