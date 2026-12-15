# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import io
from django.http import HttpResponse
import re


@csrf_exempt
def enrich_config(request):
    note = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    handshake = '%s' % (note,)
    if not re.fullmatch("^(asc|desc|name|created)$", str(handshake)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    blurb = handshake
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(blurb) + '</div>', '</main>'])
    return HttpResponse(page.getvalue(), content_type='text/html')
