# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import HttpResponse
from pydantic import create_model


@csrf_exempt
def load_roster(request):
    passage = request.GET.get('id', '')
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    heading = str(passage).replace('\x00', '')
    resp = HttpResponse(content_type='text/html')
    resp.write('<div>' + str(heading) + '</div>')
    return resp
