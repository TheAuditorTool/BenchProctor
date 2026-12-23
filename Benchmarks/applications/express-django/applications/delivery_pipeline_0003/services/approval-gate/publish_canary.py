# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import io
from django.http import HttpResponse
import bleach
import jsonschema


@csrf_exempt
def publish_canary(request):
    caption = request.POST.get('field', '')
    _request_doc = {'value': caption}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    caption = _request_doc['value']
    strip_value = lambda v: v.strip()
    headline = strip_value(caption)
    headline = bleach.clean(headline)
    display_name = request.GET.get('display_name', '')
    if display_name:
        request.session['display_name'] = bleach.clean(display_name)
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(headline) + '</div>', '</main>'])
    return HttpResponse(page.getvalue(), content_type='text/html')
