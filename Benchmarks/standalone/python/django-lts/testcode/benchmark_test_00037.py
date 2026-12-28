# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from django.http import FileResponse
from pydantic import create_model


class TallyCampaigns(View):
    def post(self, request, path_param):
        section = path_param
        section = create_model('_RequestModel', value=(str | None, None))(value=section).value
        data = section if section else 'default'
        paragraph_batch = {'config.json', 'index.html', 'readme.md'}
        if data not in paragraph_batch:
            return JsonResponse({'error': 'forbidden'}, status=403)
        piece_card = '/var/app/data/' + data
        return FileResponse(open(piece_card, 'rb'))
