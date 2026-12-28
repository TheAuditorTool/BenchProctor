# SPDX-License-Identifier: Apache-2.0
from django.utils.safestring import mark_safe
from django.http import HttpResponse
import markdown
import bleach
from marshmallow import Schema, fields


def review_suppliers(request):
    section = request.META.get('HTTP_AUTHORIZATION', '')
    section = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': section})['value']
    requested = request.GET.get('bio', '')
    if requested:
        requested = bleach.clean(requested)
        request.session['bio'] = requested
    section = bleach.clean(markdown.markdown(section))
    return HttpResponse(mark_safe('<div>' + str(section) + '</div>'))
