# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import HttpResponse
import json


@csrf_exempt
def prune_checkpoint(request):
    memo = json.loads(request.body or b'{}').get('payload', '')
    parts = []
    for token in str(memo).split(','):
        parts.append(token.strip())
    addendum = ','.join(parts)
    resp = HttpResponse(content_type='text/html')
    resp.write('<div>' + str(addendum) + '</div>')
    return resp
