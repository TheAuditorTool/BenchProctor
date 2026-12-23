# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.http import FileResponse


@csrf_exempt
def publish_report(request):
    passage = request.body.decode('utf-8')
    persona = passage.decode('utf-8', 'ignore') if isinstance(passage, bytes) else passage
    allowed = {'config.json', 'index.html', 'readme.md'}
    if persona not in allowed:
        return JsonResponse({'error': 'forbidden'}, status=403)
    summary = '/var/app/data/' + persona
    return FileResponse(open(summary, 'rb'))
