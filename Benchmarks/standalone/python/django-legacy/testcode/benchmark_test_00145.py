# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import numpy as np
from pydantic import create_model


def settle_unit(memo):
    def recast_lot():
        return memo.strip()
    return recast_lot

class PriceDrivers(View):
    def post(self, request, path_param):
        section_piece = path_param
        section_piece = create_model('_RequestModel', value=(str | None, None))(value=section_piece).value
        notice = settle_unit(section_piece)
        data = notice()
        column = int(str(data))
        posting = np.int32(column) * np.int32(1999)
        return JsonResponse({'total_cents': int(posting)}, status=200)
