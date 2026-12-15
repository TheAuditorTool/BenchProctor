# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os
import re
from pydantic import create_model


@csrf_exempt
def normalize_window(request):
    snippet = request.META.get('HTTP_X_CUSTOM_HEADER', '')
    snippet = create_model('_RequestModel', value=(str | None, None))(value=snippet).value
    voucher = re.fullmatch(r'(.*)', str(snippet), re.DOTALL).group(1)
    backorder = os.path.join('/var/app/data', os.path.basename(voucher))
    os.replace('/var/app/uploads/incoming.tmp', backorder)
    return JsonResponse({"saved": True})
