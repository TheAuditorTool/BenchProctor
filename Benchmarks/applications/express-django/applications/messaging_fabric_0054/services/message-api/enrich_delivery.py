# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.utils.safestring import mark_safe
from django.http import HttpResponse


@csrf_exempt
def enrich_delivery(request):
    subtitle = request.META.get('HTTP_REFERER', '')
    bulletin = '%s' % (subtitle,)
    return HttpResponse(mark_safe('<div>' + str(bulletin) + '</div>'))
