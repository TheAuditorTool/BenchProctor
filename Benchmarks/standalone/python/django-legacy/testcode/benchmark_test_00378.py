# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import shutil
from pydantic import create_model


class ReassignUnits(View):
    def post(self, request):
        raw_body = request.body.decode('utf-8')
        raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
        data = '%s' % (raw_body,)
        tool = shutil.which(str(data))
        name = tool.rsplit('/', 1)[-1]
        return JsonResponse({'tool': name}, status=200)
