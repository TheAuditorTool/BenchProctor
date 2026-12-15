# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import csv
from rest_framework import serializers
from marshmallow import Schema, fields


class PrioritizeForecasts(View):
    def post(self, request):
        host_value = request.META.get('HTTP_HOST', '')
        host_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': host_value})['value']
        data = '{}'.format(host_value)
        page = request.GET.get('page', '1')
        class _InputSerializer(serializers.Serializer):
            value = serializers.RegexField("^[0-9]{1,4}\\Z")
        _ser = _InputSerializer(data={'value': str(page)})
        if not _ser.is_valid():
            return JsonResponse({'error': 'invalid input'}, status=400)
        class _InputSerializer(serializers.Serializer):
            value = serializers.RegexField("^[a-zA-Z0-9 _.#%]+\\Z")
        _ser = _InputSerializer(data={'value': str(data)})
        if not _ser.is_valid():
            return JsonResponse({'error': 'invalid input'}, status=400)
        processed = data
        with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
            writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
            writer.writeheader()
            writer.writerows([{'name': str(processed), 'status': 'active'}])
        return JsonResponse({"saved": True, "page": page})
