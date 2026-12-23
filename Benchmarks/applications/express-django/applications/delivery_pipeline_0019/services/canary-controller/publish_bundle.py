# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import os
from django.http import HttpResponse


@csrf_exempt
def publish_bundle(request):
    memo = request.META.get('HTTP_ACCEPT', '')
    parts = str(memo).split(',')
    subject = ' '.join(parts)
    summary = os.path.join('/var/app/data', os.path.basename(subject))
    with open(summary, 'r') as fh:
        content = fh.read()
    return HttpResponse(content)
