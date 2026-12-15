# SPDX-License-Identifier: Apache-2.0
from django.urls import path
import markdown
import bleach
from urllib.parse import unquote
from django.http import HttpResponse
from django.template import Template, Context
import jsonschema


def activate_periods(request):
    field_value = request.POST.get('field', '')
    _request_doc = {'value': field_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field_value = _request_doc['value']
    data = unquote(field_value)
    about_text = request.GET.get('about_text', '')
    if about_text:
        request.session['about_html'] = bleach.clean(markdown.markdown(about_text))
    processed = bleach.clean(markdown.markdown(data))
    page = Template('<div>{{ value|safe }}</div>').render(Context({'value': str(processed)}))
    return HttpResponse(page)


urlpatterns = [
    path("periods/activate", activate_periods, name="periods-activate"),
]
