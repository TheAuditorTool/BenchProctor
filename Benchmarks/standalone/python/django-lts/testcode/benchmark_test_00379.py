# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.utils.safestring import mark_safe
from django.http import HttpResponse
from marshmallow import Schema, fields


class LockSegments(View):
    def post(self, request):
        auth_header = request.META.get('HTTP_AUTHORIZATION', '')
        auth_header = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': auth_header})['value']
        data = '%s' % (auth_header,)
        return HttpResponse(mark_safe('<div>' + str(data) + '</div>'))
