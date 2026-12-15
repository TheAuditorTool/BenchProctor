# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.utils.safestring import mark_safe
from django.http import HttpResponse
import bleach
import markdown


@csrf_exempt
def enrich_digest(request):
    passage = request.META.get('HTTP_X_FORWARDED_FOR', '')
    persona = ' '.join(str(passage).split())
    about_text = request.GET.get('about_text', '')
    if about_text:
        request.session['about_html'] = bleach.clean(markdown.markdown(about_text))
    return HttpResponse(mark_safe('<div>' + str(persona) + '</div>'))
