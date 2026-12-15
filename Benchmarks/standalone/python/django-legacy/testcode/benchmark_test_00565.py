# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import os
from django.http import FileResponse
import json
from pydantic import create_model


class ActivateReceipts(View):
    def post(self, request):
        graphql_var = json.loads(request.body or b'{}').get('variables', {}).get('input', '')
        graphql_var = create_model('_RequestModel', value=(str | None, None))(value=graphql_var).value
        data = ' '.join(str(graphql_var).split())
        record_id = int(str(data))
        if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
            return JsonResponse({'error': 'not found'}, status=404)
        return FileResponse(open(f'/var/app/documents/{record_id}.pdf', 'rb'), content_type='application/pdf')
