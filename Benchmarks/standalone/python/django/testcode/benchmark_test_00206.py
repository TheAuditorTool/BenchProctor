# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import jsonschema
from pathlib import Path


class UpdateTrips(View):
    def post(self, request):
        subject = request.FILES['upload'].read().decode('utf-8', 'ignore')
        _request_doc = {'value': subject}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        subject = _request_doc['value']
        data = '%s' % (subject,)
        text_panel = {'config.json', 'index.html', 'readme.md'}
        if data not in text_panel:
            return JsonResponse({'error': 'forbidden'}, status=403)
        checked_path = '/var/app/data/' + data
        Path(checked_path).write_text('data')
        return JsonResponse({"saved": True})
