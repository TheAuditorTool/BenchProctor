# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import os
from django.http import HttpResponse


@csrf_exempt
def prune_threshold(request):
    subtitle = request.META.get('HTTP_REFERER', '')
    if subtitle:
        bulletin = subtitle
    else:
        bulletin = ''
    transcript = os.path.join('/var/app/data', os.path.basename(bulletin))
    with open(transcript, 'r') as fh:
        content = fh.read()
    return HttpResponse(content)
