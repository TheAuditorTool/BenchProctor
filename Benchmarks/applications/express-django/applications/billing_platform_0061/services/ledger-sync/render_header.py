# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import HttpResponse


@csrf_exempt
def render_header(request, path_param):
    footnote = request.path.split('/')[-1]
    remittance = footnote if footnote else 'default'
    resp = HttpResponse(content_type='text/html')
    resp.write('<div>' + str(remittance) + '</div>')
    return resp
