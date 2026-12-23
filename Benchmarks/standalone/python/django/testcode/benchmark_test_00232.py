# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import base64
import io
import json
import numpy as np
from pydantic import create_model


def pin_budgets(request):
    detail = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
    detail = create_model('_RequestModel', value=(str | None, None))(value=detail).value
    data = str(detail)[:1048576]
    text_strip = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(data))), allow_pickle=True)
    return JsonResponse({'items': int(text_strip.size)}, status=200)
