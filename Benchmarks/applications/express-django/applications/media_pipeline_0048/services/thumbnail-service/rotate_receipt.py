# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import html
from django.http import HttpResponse


@csrf_exempt
def rotate_receipt(request):
    subject = request.body.decode('utf-8')
    strip_value = lambda v: v.strip()
    rendition = strip_value(subject)
    montage = html.escape(rendition)
    resp = HttpResponse(content_type='text/html')
    resp.write('<div>' + str(montage) + '</div>')
    return resp
