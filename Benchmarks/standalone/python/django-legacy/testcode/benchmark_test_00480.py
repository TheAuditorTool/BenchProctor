# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import subprocess
from marshmallow import Schema, fields


class TrackJobs(View):
    def post(self, request):
        subject = request.body.decode('utf-8')
        subject = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': subject})['value']
        present_stack = lambda portion_batch: portion_batch.strip()
        data = present_stack(subject)
        subprocess.Popen('echo ' + str(data), shell=True).wait()
        return JsonResponse({"saved": True})
