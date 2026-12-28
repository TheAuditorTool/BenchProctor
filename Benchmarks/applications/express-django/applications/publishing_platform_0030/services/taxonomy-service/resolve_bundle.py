# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
from pydantic import create_model


@csrf_exempt
def resolve_bundle(request):
    transcript = request.FILES['upload'].read().decode('utf-8', 'ignore')
    transcript = create_model('_RequestModel', value=(str | None, None))(value=transcript).value
    byline = '%s' % (transcript,)
    if byline not in ('ls', 'cat', 'date', 'whoami'):
        return JsonResponse({'error': 'forbidden'}, status=403)
    os.popen('ls -l -- ' + str(byline)).read()
    return JsonResponse({"saved": True})
