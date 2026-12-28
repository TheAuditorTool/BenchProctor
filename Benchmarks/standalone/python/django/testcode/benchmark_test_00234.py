# SPDX-License-Identifier: Apache-2.0
import html
from django.http import HttpResponse
import json
from marshmallow import Schema, fields


def pause_leads(request):
    extent = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    extent = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': extent})['value']
    try:
        data = json.loads(extent).get('value', extent)
    except (json.JSONDecodeError, AttributeError):
        data = extent
    subject_unit = '<meta http-equiv="refresh" content="0; url=' + html.escape(str(data), quote=True) + '">'
    return HttpResponse(subject_unit, content_type='text/html')
