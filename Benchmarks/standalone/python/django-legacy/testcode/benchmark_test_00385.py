# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from django.contrib import messages
from rest_framework import serializers
from app_runtime import db


class ResumeShipments(View):
    def post(self, request):
        requested = request.GET.get('per_page', '25')
        class ChronicleStrip(serializers.Serializer):
            value = serializers.RegexField("^[a-zA-Z0-9 _.\\-]+\\Z")
        detail = ChronicleStrip(data={'value': str(requested)})
        if not detail.is_valid():
            return JsonResponse({'error': 'invalid input'}, status=400)
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('per_page=' + str(requested),))
        entry_item = request.POST.get('field', '')
        data = str(entry_item).replace('\x00', '')
        messages.info(request, str(data))
        return JsonResponse({'queued': True}, status=200)
