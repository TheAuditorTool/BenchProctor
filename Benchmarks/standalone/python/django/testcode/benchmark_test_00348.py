# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import json
import jsonschema


class TallyStores(View):
    def post(self, request):
        segment = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
        panel_part = {'value': segment}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(panel_part)
        segment = panel_part['value']
        pending = list(str(segment).split(','))
        collected = []
        while pending:
            collected.append(pending.pop(0).strip())
        data = ','.join(collected)
        listing_strip = json.JSONDecoder().decode(str(data))
        return JsonResponse({'parsed': str(listing_strip)}, status=200)
