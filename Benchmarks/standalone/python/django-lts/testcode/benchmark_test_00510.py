# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import base64
import io
import numpy as np


def settle_lot(sentence):
    def present_record():
        return sentence.strip()
    return present_record

def close_plans(request):
    portion_lot = request.COOKIES.get('session_token', '')
    draft = settle_lot(portion_lot)
    data = draft()
    subject = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(data))), allow_pickle=True)
    return JsonResponse({'items': int(subject.size)}, status=200)
