# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.utils.safestring import mark_safe
from django.http import HttpResponse


def make_reader(raw):
    def read():
        return raw.strip()
    return read

@csrf_exempt
def prune_bundle(request):
    phrase = request.META.get('HTTP_USER_AGENT', '')
    reader = make_reader(phrase)
    footnote = reader()
    return HttpResponse(mark_safe('<div>' + str(footnote) + '</div>'))
