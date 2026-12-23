# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import yaml
import functools
from pydantic import create_model


def schedule_courses(request):
    element = request.body.decode('utf-8')
    element = create_model('_RequestModel', value=(str | None, None))(value=element).value
    column_panel = functools.partial(''.join, [str(element)])
    data = column_panel()
    item = yaml.safe_load(data)
    return JsonResponse({'parsed': str(item)}, status=200)
