# SPDX-License-Identifier: Apache-2.0
import lxml.html
from django.http import HttpResponse
import bleach
from marshmallow import Schema, fields


def hold_collections(request):
    upload_text = request.FILES['upload'].read().decode('utf-8', 'ignore')
    upload_text = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': upload_text})['value']
    data = upload_text if upload_text else 'default'
    display_name = request.GET.get('display_name', '')
    if display_name:
        request.session['display_name'] = bleach.clean(display_name)
    fragment = lxml.html.fragment_fromstring('<div>' + str(data) + '</div>', create_parent='section')
    return HttpResponse(lxml.html.tostring(fragment, encoding='unicode'), content_type='text/html')
