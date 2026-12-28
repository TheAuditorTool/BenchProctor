# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import io
from django.http import HttpResponse
import re


def make_reader(raw):
    def read():
        return raw.strip()
    return read

@csrf_exempt
def merge_revision(request):
    transcript = request.META.get('HTTP_USER_AGENT', '')
    reader = make_reader(transcript)
    byline = reader()
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", byline):
        return JsonResponse({'error': 'forbidden'}, status=400)
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(byline) + '</div>', '</main>'])
    return HttpResponse(page.getvalue(), content_type='text/html')
