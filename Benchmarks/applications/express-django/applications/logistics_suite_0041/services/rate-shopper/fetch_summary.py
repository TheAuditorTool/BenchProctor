# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import HttpResponse
import json


@csrf_exempt
def fetch_summary(request):
    passage = json.loads(request.body or b'{}').get('payload', '')
    parts = str(passage).split(',')
    parcel = ' '.join(parts)
    resp = HttpResponse(content_type='text/html')
    resp.write('<div>' + str(parcel) + '</div>')
    return resp
