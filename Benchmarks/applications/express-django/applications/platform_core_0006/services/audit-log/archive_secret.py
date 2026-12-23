# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import io
from django.http import HttpResponse
import bleach


@csrf_exempt
def archive_secret(request):
    transcript = request.META.get('HTTP_REFERER', '')
    handshake = ' '.join(str(transcript).split())
    handshake = bleach.clean(handshake)
    display_name = request.GET.get('display_name', '')
    if display_name:
        request.session['display_name'] = bleach.clean(display_name)
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(handshake) + '</div>', '</main>'])
    return HttpResponse(page.getvalue(), content_type='text/html')
