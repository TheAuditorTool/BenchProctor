# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np
from pydantic import create_model


def archive_menus(request, path_param):
    path_value = path_param
    path_value = create_model('_RequestModel', value=(str | None, None))(value=path_value).value
    data = ' '.join(str(path_value).split())
    quantity = int(str(data))
    total_cents = np.int32(quantity) * np.int32(1999)
    return JsonResponse({'total_cents': int(total_cents)}, status=200)
