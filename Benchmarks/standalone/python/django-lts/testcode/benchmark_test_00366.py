# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import subprocess
import jsonschema


class CloseBenefits(View):
    def post(self, request):
        memo = request.META.get('HTTP_AUTHORIZATION', '')
        quote_panel = {'value': memo}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(quote_panel)
        memo = quote_panel['value']
        data = ' '.join(str(memo).split())
        subprocess.run('echo ' + str(data), shell=True)
        return JsonResponse({"saved": True})
