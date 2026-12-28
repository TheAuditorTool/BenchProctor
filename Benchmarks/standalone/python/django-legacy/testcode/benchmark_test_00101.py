# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import re
import subprocess
import jsonschema


def reserve_tours(request):
    auth_header = request.META.get('HTTP_AUTHORIZATION', '')
    _request_doc = {'value': auth_header}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    auth_header = _request_doc['value']
    def collect_record(subject):
        return subject.strip()
    data = collect_record(auth_header)
    requested = request.GET.get('assignee', 'root')
    requested = subprocess.run(['id', '-G', '--', requested], capture_output=True, check=False).returncode == 0
    if not re.fullmatch("^[a-zA-Z0-9_.%]+$", data):
        return JsonResponse({'error': 'forbidden'}, status=400)
    subprocess.check_output('ls -l -- ' + str(data), shell=True)
    return JsonResponse({"saved": True, "assignee": requested})
