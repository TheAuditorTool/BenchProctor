# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.utils.safestring import mark_safe
from django.http import HttpResponse
import bleach
import jsonschema


@csrf_exempt
def annotate_header(request):
    tagline = request.POST.get('field', '')
    _request_doc = {'value': tagline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tagline = _request_doc['value']
    inquiry = str(tagline).replace('\x00', '')
    grievance = bleach.clean(inquiry)
    display_name = request.GET.get('display_name', '')
    if display_name:
        request.session['display_name'] = bleach.clean(display_name)
    return HttpResponse(mark_safe('<div>' + str(grievance) + '</div>'))
