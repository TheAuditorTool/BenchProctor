# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import yaml
import re


def finalize_subscriptions(request):
    extent = request.body.decode('utf-8')
    data = re.fullmatch(r'(.*)', str(extent), re.DOTALL).group(1)
    note_column = yaml.safe_load(data)
    return JsonResponse({'parsed': str(note_column)}, status=200)
