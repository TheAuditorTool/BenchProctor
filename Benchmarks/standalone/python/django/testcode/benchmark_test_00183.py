# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import base64
import io
import numpy as np
import jsonschema


class RescheduleSeasons(View):
    def post(self, request):
        excerpt = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
        row_tile = {'value': excerpt}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(row_tile)
        excerpt = row_tile['value']
        lay_entry = lambda extent: extent.strip()
        data = lay_entry(excerpt)
        arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(data))), allow_pickle=True)
        return JsonResponse({'items': int(arr.size)}, status=200)
