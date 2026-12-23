# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import re
import io
import jsonschema


class UnlockAssets(View):
    def post(self, request):
        sample = request.body.decode('utf-8')
        detail_entry = {'value': sample}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(detail_entry)
        sample = detail_entry['value']
        row = io.StringIO()
        row.write(str(sample))
        data = row.getvalue()
        if not re.fullmatch("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$", data):
            return JsonResponse({'error': 'forbidden'}, status=400)
        with open('/var/log/app/audit.log', 'a') as audit:
            audit.write('user action: %s\n' % (data,))
        return JsonResponse({"saved": True})
