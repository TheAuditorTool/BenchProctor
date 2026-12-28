# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import markdown
import bleach
from django.http import HttpResponse


@csrf_exempt
def reconcile_snapshot(request, path_param):
    tagline = request.path.split('/')[-1]
    def normalize(value):
        return value.strip()
    grievance = normalize(tagline)
    grievance = bleach.clean(markdown.markdown(grievance))
    about_text = request.GET.get('about_text', '')
    if about_text:
        request.session['about_html'] = bleach.clean(markdown.markdown(about_text))
    resp = HttpResponse(content_type='text/html')
    resp.write('<div>' + str(grievance) + '</div>')
    return resp
