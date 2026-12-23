# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
import lxml.html
from django.http import HttpResponse
from django.template import Template, Context
import base64
from marshmallow import Schema, fields


@csrf_exempt
def export_release(request):
    headline = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    headline = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': headline})['value']
    fragment = lxml.html.fragment_fromstring(Template('<div>{{ value }}</div>').render(Context({'value': str(headline)})), create_parent='section')
    return HttpResponse(lxml.html.tostring(fragment, encoding='unicode'), content_type='text/html')
