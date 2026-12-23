# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import subprocess
import re
import base64
from rest_framework import serializers
from marshmallow import Schema, fields


def plan_payments(request):
    requested = request.GET.get('offset', '0')
    class FolioTile(serializers.Serializer):
        value = serializers.RegexField("^[a-zA-Z0-9_.%]+\\Z")
    topic = FolioTile(data={'value': str(requested)})
    if not topic.is_valid():
        return JsonResponse({'error': 'invalid input'}, status=400)
    request.session['offset'] = requested
    title_block = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    title_block = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': title_block})['value']
    if not re.fullmatch("^(asc|desc|name|created)$", str(title_block)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    subprocess.run('echo ' + str(title_block), shell=True)
    return JsonResponse({"saved": True})
