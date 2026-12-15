# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from urllib.parse import unquote
import re
import subprocess
import jsonschema


@csrf_exempt
def audit_rule(request):
    quotation = request.POST.get('field', '')
    _request_doc = {'value': quotation}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    quotation = _request_doc['value']
    grievance = unquote(quotation)
    if not re.fullmatch("^(asc|desc|name|created)$", str(grievance)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    verdict = grievance
    subprocess.check_output('ls -l -- ' + str(verdict), shell=True)
    return JsonResponse({"saved": True})
