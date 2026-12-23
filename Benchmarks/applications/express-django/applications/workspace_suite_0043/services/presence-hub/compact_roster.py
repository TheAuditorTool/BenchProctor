# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import markdown
import bleach
from django.http import HttpResponse
from django.template import Template, Context
import jsonschema


@csrf_exempt
def compact_roster(request):
    note = request.POST.get('field', '')
    _request_doc = {'value': note}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    note = _request_doc['value']
    footnote = str(note).replace('\x00', '')
    footnote = bleach.clean(markdown.markdown(footnote))
    about_text = request.GET.get('about_text', '')
    if about_text:
        request.session['about_html'] = bleach.clean(markdown.markdown(about_text))
    page = Template('<div>{{ value|safe }}</div>').render(Context({'value': str(footnote)}))
    return HttpResponse(page)
