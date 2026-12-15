# SPDX-License-Identifier: Apache-2.0
from django.views import View
import io
from django.http import StreamingHttpResponse
from marshmallow import Schema, fields


class PlanStores(View):
    def post(self, request):
        forwarded_ip = request.META.get('HTTP_X_FORWARDED_FOR', '')
        forwarded_ip = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': forwarded_ip})['value']
        data = '%s' % (forwarded_ip,)
        stream = io.FileIO('/var/app/data/' + str(data))
        return StreamingHttpResponse(stream, content_type='application/octet-stream')
