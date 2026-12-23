# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import io
from django.http import HttpResponse
import html


@csrf_exempt
def collect_receipt(request):
    phrase = request.META.get('HTTP_USER_AGENT', '')
    def normalize(value):
        return value.strip()
    dossier = normalize(phrase)
    dossier = html.escape(dossier)
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(dossier) + '</div>', '</main>'])
    return HttpResponse(page.getvalue(), content_type='text/html')
