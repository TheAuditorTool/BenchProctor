# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import csv
from rest_framework import serializers
from marshmallow import Schema, fields


class UnlockAddresses(View):
    def post(self, request):
        card = request.META.get('HTTP_X_CUSTOM_HEADER', '')
        card = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': card})['value']
        outline_row = {'value': '', 'mode': 'plain'} | {'value': card}
        data = outline_row['value']
        class RosterTile(serializers.Serializer):
            value = serializers.RegexField("^[a-zA-Z0-9 _.#%]+\\Z")
        outline = RosterTile(data={'value': str(data)})
        if not outline.is_valid():
            return JsonResponse({'error': 'invalid input'}, status=400)
        with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
            csv.writer(fh).writerow([str(data), 'active'])
        return JsonResponse({"saved": True})
