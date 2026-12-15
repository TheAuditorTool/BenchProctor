# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import io
from django.http import HttpResponse
import markdown
import bleach


@csrf_exempt
def audit_checkpoint(request):
    remark = request.body.decode('utf-8')
    headline = remark.decode('utf-8', 'ignore') if isinstance(remark, bytes) else remark
    caption = bleach.clean(markdown.markdown(headline))
    about_text = request.GET.get('about_text', '')
    if about_text:
        request.session['about_html'] = bleach.clean(markdown.markdown(about_text))
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(caption) + '</div>', '</main>'])
    return HttpResponse(page.getvalue(), content_type='text/html')
