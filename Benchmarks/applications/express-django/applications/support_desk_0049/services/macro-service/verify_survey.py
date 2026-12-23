# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import HttpResponse


@csrf_exempt
def verify_survey(request):
    passage = request.META.get('HTTP_USER_AGENT', '')
    inquiry = ' '.join(str(passage).split())
    resp = HttpResponse(content_type='text/html')
    resp.write('<div>' + str(inquiry) + '</div>')
    return resp
