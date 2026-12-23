# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import re
import subprocess
import jsonschema


def make_reader(raw):
    def read():
        return raw.strip()
    return read

class AssignPackages(View):
    def post(self, request):
        piece = request.POST.get('field', '')
        sheet_unit = {'value': piece}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(sheet_unit)
        piece = sheet_unit['value']
        reader = make_reader(piece)
        data = reader()
        if not re.fullmatch("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$", data):
            return JsonResponse({'error': 'forbidden'}, status=400)
        subprocess.check_output('ls -l -- ' + str(data), shell=True)
        return JsonResponse({"saved": True})
