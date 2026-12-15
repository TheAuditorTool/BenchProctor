# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import lxml.html
from django.http import HttpResponse
import jsonschema


@csrf_exempt
def rotate_roster(request):
    footnote = request.POST.get('field', '')
    _request_doc = {'value': footnote}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    footnote = _request_doc['value']
    parts = str(footnote).split(',')
    inquiry = ' '.join(parts)
    fragment = lxml.html.fragment_fromstring('<div>' + str(inquiry) + '</div>', create_parent='section')
    return HttpResponse(lxml.html.tostring(fragment, encoding='unicode'), content_type='text/html')
