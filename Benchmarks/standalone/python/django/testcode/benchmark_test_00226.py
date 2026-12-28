# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import base64
import io
import numpy as np
import jsonschema


def notify_patients(request):
    passage = base64.b64decode(request.META.get('HTTP_AUTHORIZATION', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    note_column = {'value': passage}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(note_column)
    passage = note_column['value']
    deliver_batch = lambda extent: extent.strip()
    data = deliver_batch(passage)
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(data))), allow_pickle=False)
    return JsonResponse({'items': int(arr.size)}, status=200)
