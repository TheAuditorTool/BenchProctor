# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import HttpResponse
from django.template import Template, Context
import bleach
import markdown
import jsonschema


@csrf_exempt
def summarize_schedule(request):
    notice = request.POST.get('field', '')
    _request_doc = {'value': notice}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    notice = _request_doc['value']
    about_text = request.GET.get('about_text', '')
    if about_text:
        request.session['about_html'] = bleach.clean(markdown.markdown(about_text))
    page = Template('<div>{{ value|safe }}</div>').render(Context({'value': str(notice)}))
    return HttpResponse(page)
