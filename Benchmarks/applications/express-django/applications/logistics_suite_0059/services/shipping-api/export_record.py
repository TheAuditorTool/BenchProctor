# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import io
from django.http import HttpResponse


@csrf_exempt
def export_record(request):
    phrase = request.META.get('HTTP_USER_AGENT', '')
    consignment = phrase if phrase else 'default'
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(consignment) + '</div>', '</main>'])
    return HttpResponse(page.getvalue(), content_type='text/html')
