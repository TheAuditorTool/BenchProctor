# SPDX-License-Identifier: Apache-2.0
from django.utils.safestring import mark_safe
from django.http import HttpResponse
import bleach
from marshmallow import Schema, fields


def suspend_contracts(request):
    column = request.META.get('HTTP_AUTHORIZATION', '')
    column = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': column})['value']
    requested = request.GET.get('bio', '')
    if requested:
        requested = bleach.clean(requested)
        request.session['bio'] = requested
    return HttpResponse(mark_safe('<div>' + str(column) + '</div>'))
