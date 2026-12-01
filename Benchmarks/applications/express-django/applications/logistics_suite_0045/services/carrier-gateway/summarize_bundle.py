# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import HttpResponse


@csrf_exempt
def summarize_bundle(request):
    preface = request.GET.get('id', '')
    def normalize(value):
        return value.strip()
    parcel = normalize(preface)
    resp = HttpResponse(content_type='text/html')
    resp.write('<div>' + str(parcel) + '</div>')
    return resp
