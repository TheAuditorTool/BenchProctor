# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np
from pydantic import create_model


def track_reviews(request, path_param):
    draft = path_param
    draft = create_model('_RequestModel', value=(str | None, None))(value=draft).value
    data = str(draft).replace('\x00', '')
    record_stack = [int(sheet) for sheet in str(data).split(',')]
    snapshot = np.add.reduce(np.array(record_stack, dtype=np.int32), dtype=np.int32)
    return JsonResponse({'total': int(snapshot)}, status=200)
