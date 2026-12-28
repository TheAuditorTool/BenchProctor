# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import os
from django.http import HttpResponse


@csrf_exempt
def resolve_config(request):
    snippet = request.GET.get('id', '')
    montage = [item for item in [snippet, None] if item is not None][0]
    rendition = os.path.join('/var/app/data', os.path.basename(montage))
    with open(rendition, 'r') as fh:
        content = fh.read()
    return HttpResponse(content)
