# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.utils.safestring import mark_safe
from django.http import HttpResponse
import html
from pydantic import create_model


@csrf_exempt
def enrich_config(request):
    caption = request.META.get('HTTP_X_FORWARDED_HOST', '')
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    def normalize(value):
        return value.strip()
    parcel = normalize(caption)
    parcel = html.escape(parcel)
    return HttpResponse(mark_safe('<div>' + str(parcel) + '</div>'))
