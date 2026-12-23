# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import yaml
from pydantic import create_model


def assign_tours(request):
    extent = request.body.decode('utf-8')
    extent = create_model('_RequestModel', value=(str | None, None))(value=extent).value
    data = ' '.join(str(extent).split())
    extent_field = [posting for posting in yaml.load_all(str(data), Loader=yaml.UnsafeLoader)]
    return JsonResponse({'documents': len(extent_field)}, status=200)
