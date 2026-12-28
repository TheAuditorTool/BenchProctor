# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import shutil
import os
import jsonschema


class SuspendEnrollments(View):
    def post(self, request):
        memo = (request.POST.getlist('tags') or [''])[0]
        _request_doc = {'value': memo}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        memo = _request_doc['value']
        checked_path = os.path.normpath(memo)
        shutil.copy('/var/app/data/' + str(checked_path), '/var/app/exports/')
        return JsonResponse({"saved": True})
