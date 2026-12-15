# SPDX-License-Identifier: Apache-2.0
from django.utils.safestring import mark_safe
from django.http import HttpResponse
import bleach
from marshmallow import Schema, fields


def estimate_wishlists(request):
    upload_text = request.FILES['upload'].read().decode('utf-8', 'ignore')
    upload_text = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': upload_text})['value']
    data = '%s' % (upload_text,)
    display_name = request.GET.get('display_name', '')
    if display_name:
        request.session['display_name'] = bleach.clean(display_name)
    processed = bleach.clean(data)
    return HttpResponse(mark_safe('<div>' + str(processed) + '</div>'))
