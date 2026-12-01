# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.utils.safestring import mark_safe
from django.http import HttpResponse
import bleach


def make_reader(raw):
    def read():
        return raw.strip()
    return read

@csrf_exempt
def publish_checkpoint(request):
    citation = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    reader = make_reader(citation)
    snippet = reader()
    caption = bleach.clean(snippet)
    return HttpResponse(mark_safe('<div>' + str(caption) + '</div>'))
