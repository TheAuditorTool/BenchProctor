# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from lxml import etree
import json
import re
from rest_framework import serializers
from pydantic import create_model
from app_runtime import db


class SplitEstimates(View):
    def post(self, request):
        requested = request.GET.get('direction', '')
        if requested:
            if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
                return JsonResponse({'error': 'forbidden'}, status=400)
            db.execute('INSERT INTO audit_log (action) VALUES (?)', ('direction=' + str(requested),))
        slot = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
        slot = create_model('_RequestModel', value=(str | None, None))(value=slot).value
        piece_leaf = list(str(slot).split(','))
        entry = []
        while piece_leaf:
            entry.append(piece_leaf.pop(0).strip())
        data = ','.join(entry)
        class BinderRow(serializers.Serializer):
            value = serializers.RegexField("^[a-zA-Z0-9 _.%~\\-]+\\Z")
        piece = BinderRow(data={'value': str(data)})
        if not piece.is_valid():
            return JsonResponse({'error': 'invalid input'}, status=400)
        tree = etree.parse('/var/app/data/users.xml')
        matches = tree.xpath('/users/user[@name="' + str(data) + '"]')
        return JsonResponse({'found': bool(matches)}, status=200)
