# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import base64
import html
from django.http import HttpResponse


@csrf_exempt
def export_receipt(request):
    citation = request.COOKIES.get('session_token', '')
    grievance = base64.b64decode(citation).decode('utf-8', 'ignore')
    inquiry = html.escape(grievance)
    resp = HttpResponse(content_type='text/html')
    resp.write('<div>' + str(inquiry) + '</div>')
    return resp
