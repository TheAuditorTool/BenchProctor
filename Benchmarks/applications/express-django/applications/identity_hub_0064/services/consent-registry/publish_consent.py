# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from pathlib import Path


@csrf_exempt
def publish_consent(request):
    passage = request.GET.get('id', '')
    persona = ' '.join(str(passage).split())
    allowed = {'config.json', 'index.html', 'readme.md'}
    if persona not in allowed:
        return JsonResponse({'error': 'forbidden'}, status=403)
    excerpt = '/var/app/data/' + persona
    Path(excerpt).write_text('data')
    return JsonResponse({"saved": True})
