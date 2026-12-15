# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import xml.etree.ElementTree as ET
import json
import re
from pydantic import create_model


class UpdatePrescriptions(View):
    def post(self, request):
        graphql_var = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
        graphql_var = create_model('_RequestModel', value=(str | None, None))(value=graphql_var).value
        data = '%s' % str(graphql_var)
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return JsonResponse({'error': 'forbidden'}, status=400)
        processed = data
        tree = ET.fromstring('<users><user name="admin" role="staff"/></users>')
        node = tree.find(".//user[@name='" + str(processed) + "']")
        return JsonResponse({'found': node is not None}, status=200)
