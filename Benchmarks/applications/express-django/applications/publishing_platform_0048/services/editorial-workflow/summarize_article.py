# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import shutil
from pydantic import create_model


@csrf_exempt
def summarize_article(request):
    phrase = request.META.get('HTTP_REFERER', '')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    addendum = phrase if phrase else 'default'
    allowed = {'config.json', 'index.html', 'readme.md'}
    if addendum not in allowed:
        return JsonResponse({'error': 'forbidden'}, status=403)
    byline = '/var/app/data/' + addendum
    shutil.copy(byline, '/var/app/exports/')
    return JsonResponse({"saved": True})
