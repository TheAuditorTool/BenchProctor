# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import FileResponse
from pydantic import create_model


@csrf_exempt
def format_stream(request):
    tagline = request.META.get('HTTP_REFERER', '')
    tagline = create_model('_RequestModel', value=(str | None, None))(value=tagline).value
    entries = {'value': tagline}
    rendition = entries.get('value', '')
    return FileResponse(open('/var/app/data/' + str(rendition), 'rb'))
