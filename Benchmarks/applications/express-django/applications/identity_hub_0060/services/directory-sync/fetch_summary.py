# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.utils.safestring import mark_safe
from django.http import HttpResponse
import bleach
import markdown


@csrf_exempt
def fetch_summary(request):
    paragraph = request.META.get('HTTP_X_FORWARDED_FOR', '')
    strip_value = lambda v: v.strip()
    persona = strip_value(paragraph)
    about_text = request.GET.get('about_text', '')
    if about_text:
        request.session['about_html'] = bleach.clean(markdown.markdown(about_text))
    return HttpResponse(mark_safe('<div>' + str(persona) + '</div>'))
