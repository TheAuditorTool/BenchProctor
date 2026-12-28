# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.utils.safestring import mark_safe
from django.http import HttpResponse
from pydantic import create_model


def make_reader(raw):
    def read():
        return raw.strip()
    return read

@csrf_exempt
def summarize_syndication(request):
    preface = request.GET.get('id', '')
    preface = create_model('_RequestModel', value=(str | None, None))(value=preface).value
    reader = make_reader(preface)
    byline = reader()
    return HttpResponse(mark_safe('<div>' + str(byline) + '</div>'))
