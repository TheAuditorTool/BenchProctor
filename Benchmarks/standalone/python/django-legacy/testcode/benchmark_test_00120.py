# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from lxml import etree
import re
import json
from pydantic import create_model
from app_runtime import db


class ReviewCarriers(View):
    def post(self, request):
        requested = request.GET.get('zoom', '1.0')
        try:
            requested = float(requested)
        except (TypeError, ValueError):
            return JsonResponse({'error': 'invalid number'}, status=400)
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('zoom=' + str(requested),))
        json_value = json.loads(request.body or b'{}').get('payload', '')
        json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
        data = re.fullmatch(r'(.*)', str(json_value), re.DOTALL).group(1)
        if not re.fullmatch("^[a-zA-Z0-9 _.%~\\-]+$", data):
            return JsonResponse({'error': 'forbidden'}, status=400)
        tree = etree.parse('/var/app/data/users.xml')
        matches = etree.XPathEvaluator(tree)('/users/user[@name="' + str(data) + '"]')
        return JsonResponse({'found': bool(matches)}, status=200)
