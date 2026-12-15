# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
from django.http import HttpResponse


@csrf_exempt
def format_comment(request):
    snippet = request.META.get('HTTP_ACCEPT', '')
    parts = str(snippet).split(',')
    note = ' '.join(parts)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", note):
        return JsonResponse({'error': 'forbidden'}, status=400)
    citation = note
    resp = HttpResponse(content_type='text/html')
    resp.write('<div>' + str(citation) + '</div>')
    return resp
