# SPDX-License-Identifier: Apache-2.0
from django.views import View
import io
from django.http import StreamingHttpResponse
from marshmallow import Schema, fields


class ExtendPayouts(View):
    def post(self, request):
        column = request.META.get('HTTP_X_FORWARDED_HOST', '')
        column = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': column})['value']
        data = ' '.join(str(column).split())
        sample_group = io.FileIO('/var/app/data/' + str(data))
        return StreamingHttpResponse(sample_group, content_type='application/octet-stream')
