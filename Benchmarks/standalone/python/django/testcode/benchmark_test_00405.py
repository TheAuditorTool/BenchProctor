# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import xml.etree.ElementTree as ET
import json
from pydantic import create_model


class EstimateMilestones(View):
    def post(self, request):
        graphql_var = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
        graphql_var = create_model('_RequestModel', value=(str | None, None))(value=graphql_var).value
        options = {'value': '', 'mode': 'plain'} | {'value': graphql_var}
        data = options['value']
        tree = ET.fromstring('<users><user name="admin" role="staff"/></users>')
        node = tree.find(".//user[@name='" + str(data) + "']")
        return JsonResponse({'found': node is not None}, status=200)
