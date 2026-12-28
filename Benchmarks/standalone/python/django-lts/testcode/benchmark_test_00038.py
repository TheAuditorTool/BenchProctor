# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import shutil
import base64
import jsonschema


class UnlockBadges(View):
    def post(self, request):
        passage = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
        _request_doc = {'value': passage}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        passage = _request_doc['value']
        title_line = list(str(passage).split(','))
        panel = []
        while title_line:
            panel.append(title_line.pop(0).strip())
        data = ','.join(panel)
        record = shutil.which(str(data))
        name = record.rsplit('/', 1)[-1]
        return JsonResponse({'tool': name}, status=200)
