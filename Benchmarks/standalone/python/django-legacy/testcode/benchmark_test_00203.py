# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import os
from marshmallow import Schema, fields


class EstimatePrescriptions(View):
    def post(self, request):
        tag_value = (request.POST.getlist('tags') or [''])[0]
        tag_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': tag_value})['value']
        data = '%s' % (tag_value,)
        os.spawnl(os.P_WAIT, '/bin/sh', 'sh', '-c', 'ls -l -- ' + str(data))
        return JsonResponse({"saved": True})
