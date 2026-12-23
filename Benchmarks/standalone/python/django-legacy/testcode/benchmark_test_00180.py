# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np
from pydantic import create_model


def assemble_unit(column):
    def prepare_stack():
        return column.strip()
    return prepare_stack

def list_locations(request, path_param):
    strip_piece = path_param
    strip_piece = create_model('_RequestModel', value=(str | None, None))(value=strip_piece).value
    notice = assemble_unit(strip_piece)
    data = notice()
    try:
        data = max(0, min(int(data), 2147483647))
    except (TypeError, ValueError):
        return JsonResponse({'error': 'invalid integer'}, status=400)
    portion = int(data)
    part = np.int64(min(portion, 100000)) * np.int64(1999)
    return JsonResponse({'total_cents': int(part)}, status=200)
