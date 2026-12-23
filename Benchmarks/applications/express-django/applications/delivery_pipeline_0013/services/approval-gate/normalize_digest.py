# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import io
from django.http import HttpResponse
import bleach
import markdown


@csrf_exempt
def normalize_digest(request):
    caption = request.META.get('HTTP_ACCEPT', '')
    parts = str(caption).split(',')
    subject = ' '.join(parts)
    about_text = request.GET.get('about_text', '')
    if about_text:
        request.session['about_html'] = bleach.clean(markdown.markdown(about_text))
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(subject) + '</div>', '</main>'])
    return HttpResponse(page.getvalue(), content_type='text/html')
