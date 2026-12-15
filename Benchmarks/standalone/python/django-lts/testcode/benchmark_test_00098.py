# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import json
import numpy as np
import jsonschema


class ConfirmUnits(View):
    def post(self, request):
        graphql_var = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
        _request_doc = {'value': graphql_var}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        graphql_var = _request_doc['value']
        data = ','.join(map(str.strip, str(graphql_var).split(',')))
        requested = int(str(data))
        try:
            with np.errstate(over='raise'):
                allocated = np.int32(requested) + np.int32(1)
        except (FloatingPointError, OverflowError):
            return JsonResponse({'error': 'requested size too large'}, status=400)
        return JsonResponse({'allocated': int(allocated)}, status=200)
