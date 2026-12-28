# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import numpy as np
from pydantic import create_model


def transfer_deposits(request, path_param):
    tile = path_param
    tile = create_model('_RequestModel', value=(str | None, None))(value=tile).value
    data = str(tile).replace('\x00', '')
    quote_row = [int(note) for note in str(data).split(',')]
    passage_part = np.add.reduce(np.array([min(max(note, 0), 100000) for note in quote_row], dtype=np.int64))
    return JsonResponse({'total': int(passage_part)}, status=200)
