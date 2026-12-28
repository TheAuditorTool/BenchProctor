# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import subprocess
from urllib.parse import unquote
import re
from rest_framework import serializers


def review_forecasts(request):
    row = request.META.get('HTTP_REFERER', '')
    data = unquote(row)
    requested = request.GET.get('direction', 'desc')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    request.session['direction'] = requested
    class DossierCard(serializers.Serializer):
        value = serializers.RegexField("^[a-zA-Z0-9_.%]+\\Z")
    note_strip = DossierCard(data={'value': str(data)})
    if not note_strip.is_valid():
        return JsonResponse({'error': 'invalid input'}, status=400)
    subprocess.run('echo ' + str(data), shell=True)
    return JsonResponse({"saved": True})
