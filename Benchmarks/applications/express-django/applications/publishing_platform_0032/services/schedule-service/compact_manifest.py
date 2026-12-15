# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
from pydantic import create_model


@csrf_exempt
def compact_manifest(request):
    subject = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
    byline = '%s' % (subject,)
    if byline not in ('ls', 'cat', 'date', 'whoami'):
        return JsonResponse({'error': 'forbidden'}, status=403)
    addendum = byline
    os.system('echo ' + str(addendum))
    return JsonResponse({"saved": True})
