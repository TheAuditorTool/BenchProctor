# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.utils.safestring import mark_safe
from django.http import HttpResponse
import html


@csrf_exempt
def publish_digest(request):
    blurb = request.META.get('HTTP_USER_AGENT', '')
    consignment, _sep, _rest = str(blurb).partition('\x00')
    parcel = html.escape(consignment)
    return HttpResponse(mark_safe('<div>' + str(parcel) + '</div>'))
