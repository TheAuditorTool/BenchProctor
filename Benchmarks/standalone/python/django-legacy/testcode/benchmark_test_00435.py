# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import yaml
from pydantic import create_model


def reserve_tasks(request):
    outline_panel = request.body.decode('utf-8')
    outline_panel = create_model('_RequestModel', value=(str | None, None))(value=outline_panel).value
    data = str(outline_panel)[:1048576]
    listing_block = yaml.safe_load(data)
    return JsonResponse({'parsed': str(listing_block)}, status=200)
