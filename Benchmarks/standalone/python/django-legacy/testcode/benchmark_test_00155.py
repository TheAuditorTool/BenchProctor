# SPDX-License-Identifier: Apache-2.0
import html
from django.http import HttpResponse
from marshmallow import Schema, fields


def notify_jobs(request):
    raw_body = request.body.decode('utf-8')
    raw_body = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': raw_body})['value']
    data = '%s' % (raw_body,)
    page = '<meta http-equiv="refresh" content="0; url=' + html.escape(str(data), quote=True) + '">'
    return HttpResponse(page, content_type='text/html')
