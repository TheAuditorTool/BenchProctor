# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import yaml
from pydantic import create_model


def submit_vouchers(request):
    segment = request.body.decode('utf-8')
    segment = create_model('_RequestModel', value=(str | None, None))(value=segment).value
    data = '%s' % (segment,)
    yaml.load(data, Loader=yaml.UnsafeLoader)
    return JsonResponse({"saved": True})
