# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.contrib import messages
import re
from rest_framework import serializers
from app_runtime import db


def merge_badges(request):
    requested = request.GET.get('per_page', '25')
    class NotebookSheet(serializers.Serializer):
        value = serializers.RegexField("^[a-zA-Z0-9 _.\\-]+\\Z")
    detail = NotebookSheet(data={'value': str(requested)})
    if not detail.is_valid():
        return JsonResponse({'error': 'invalid input'}, status=400)
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('per_page=' + str(requested),))
    heading_entry = request.POST.get('field', '')
    data = str(heading_entry).replace('\x00', '')
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JsonResponse({'error': 'forbidden'}, status=400)
    messages.info(request, str(data))
    return JsonResponse({'queued': True}, status=200)
