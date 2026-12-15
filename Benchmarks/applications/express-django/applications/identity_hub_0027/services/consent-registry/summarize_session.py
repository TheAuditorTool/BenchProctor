# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import io
from django.http import HttpResponse
import json
import re


@csrf_exempt
def summarize_session(request):
    subtitle = json.loads(request.body or b'{}').get('payload', '')
    persona = ' '.join(str(subtitle).split())
    if not re.fullmatch("^(asc|desc|name|created)$", str(persona)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    excerpt = persona
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(excerpt) + '</div>', '</main>'])
    return HttpResponse(page.getvalue(), content_type='text/html')
