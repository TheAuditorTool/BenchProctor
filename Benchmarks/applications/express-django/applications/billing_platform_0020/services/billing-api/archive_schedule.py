# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.utils.safestring import mark_safe
from django.http import HttpResponse
import markdown
import bleach


@csrf_exempt
def archive_schedule(request):
    phrase = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    parts = str(phrase).split(',')
    remittance = ' '.join(parts)
    remittance = bleach.clean(markdown.markdown(remittance))
    about_text = request.GET.get('about_text', '')
    if about_text:
        request.session['about_html'] = bleach.clean(markdown.markdown(about_text))
    return HttpResponse(mark_safe('<div>' + str(remittance) + '</div>'))
