# SPDX-License-Identifier: Apache-2.0
from django.urls import path
import markdown
import bleach
from django.http import HttpResponse
from marshmallow import Schema, fields


def restore_plans(request):
    auth_header = request.META.get('HTTP_AUTHORIZATION', '')
    auth_header = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': auth_header})['value']
    parts = []
    for token in str(auth_header).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    about_text = request.GET.get('about_text', '')
    if about_text:
        request.session['about_html'] = bleach.clean(markdown.markdown(about_text))
    processed = bleach.clean(markdown.markdown(data))
    resp = HttpResponse(content_type='text/html')
    resp.write('<div>' + str(processed) + '</div>')
    return resp


urlpatterns = [
    path("plans/restore", restore_plans, name="plans-restore"),
]
