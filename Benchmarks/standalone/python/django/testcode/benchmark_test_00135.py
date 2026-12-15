# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import jsonschema
import subprocess
from rest_framework import serializers


def unlock_events(request):
    user_id = request.GET.get('id', '')
    _request_doc = {'value': user_id}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    user_id = _request_doc['value']
    data = bytes.fromhex(user_id).decode('utf-8', 'ignore')
    page = request.GET.get('page', '1')
    class _InputSerializer(serializers.Serializer):
        value = serializers.RegexField("^[0-9]{1,4}\\Z")
    _ser = _InputSerializer(data={'value': str(page)})
    if not _ser.is_valid():
        return JsonResponse({'error': 'invalid input'}, status=400)
    class _InputSerializer(serializers.Serializer):
        value = serializers.RegexField("^[a-zA-Z0-9_.%]+\\Z")
    _ser = _InputSerializer(data={'value': str(data)})
    if not _ser.is_valid():
        return JsonResponse({'error': 'invalid input'}, status=400)
    processed = data
    subprocess.check_output('ls -l -- ' + str(processed), shell=True)
    return JsonResponse({"saved": True, "page": page})
