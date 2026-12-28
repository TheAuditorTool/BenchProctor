# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import io
from django.http import HttpResponse
import re


@csrf_exempt
def build_header(request):
    note = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    grievance = str(note).replace('\x00', '')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", grievance):
        return JsonResponse({'error': 'forbidden'}, status=400)
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(grievance) + '</div>', '</main>'])
    return HttpResponse(page.getvalue(), content_type='text/html')
