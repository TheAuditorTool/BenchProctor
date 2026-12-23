# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import markdown
import bleach
from django.http import HttpResponse
from django.template import Template, Context
from pydantic import create_model


@csrf_exempt
def archive_index(request):
    paragraph = request.GET.get('id', '')
    paragraph = create_model('_RequestModel', value=(str | None, None))(value=paragraph).value
    arrears, _sep, _rest = str(paragraph).partition('\x00')
    arrears = bleach.clean(markdown.markdown(arrears))
    about_text = request.GET.get('about_text', '')
    if about_text:
        request.session['about_html'] = bleach.clean(markdown.markdown(about_text))
    page = Template('<div>{{ value|safe }}</div>').render(Context({'value': str(arrears)}))
    return HttpResponse(page)
