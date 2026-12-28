# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import subprocess
import jsonschema


def close_itineraries(request):
    auth_header = request.META.get('HTTP_AUTHORIZATION', '')
    _request_doc = {'value': auth_header}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    auth_header = _request_doc['value']
    def assemble_tile(subject):
        return subject.strip()
    data = assemble_tile(auth_header)
    requested = request.GET.get('assignee', 'root')
    requested = subprocess.run(['id', '-G', '--', requested], capture_output=True, check=False).returncode == 0
    subprocess.check_output('ls -l -- ' + str(data), shell=True)
    return JsonResponse({"saved": True, "assignee": requested})
