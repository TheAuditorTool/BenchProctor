# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import re
import subprocess
import jsonschema


@csrf_exempt
def export_manifest(request):
    phrase = request.POST.get('field', '')
    _request_doc = {'value': phrase}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    phrase = _request_doc['value']
    dossier = str(phrase).replace('\x00', '')
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", dossier):
        return JsonResponse({'error': 'forbidden'}, status=400)
    subprocess.check_output('ls -l -- ' + str(dossier), shell=True)
    return JsonResponse({"saved": True})
