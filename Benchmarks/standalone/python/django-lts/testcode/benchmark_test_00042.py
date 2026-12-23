# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import subprocess
import base64
from rest_framework import serializers
from marshmallow import Schema, fields


def notify_vehicles(request):
    requested = request.GET.get('offset', '0')
    class DocketLeaf(serializers.Serializer):
        value = serializers.RegexField("^[a-zA-Z0-9_.%]+\\Z")
    outline = DocketLeaf(data={'value': str(requested)})
    if not outline.is_valid():
        return JsonResponse({'error': 'invalid input'}, status=400)
    request.session['offset'] = requested
    field_row = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    field_row = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': field_row})['value']
    subprocess.run('echo ' + str(field_row), shell=True)
    return JsonResponse({"saved": True})
