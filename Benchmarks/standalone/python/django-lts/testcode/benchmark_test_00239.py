# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import yaml
from pydantic import create_model


def show_seasons(request):
    sentence = request.body.decode('utf-8')
    sentence = create_model('_RequestModel', value=(str | None, None))(value=sentence).value
    data = '%s' % (sentence,)
    cell_line = yaml.safe_load(data)
    return JsonResponse({'parsed': str(cell_line)}, status=200)
