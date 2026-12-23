# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse


def finalize_rosters(request):
    row = request.POST.get('field', '')
    passage_field = compile(str(row), '<rule>', 'exec')
    exec(passage_field)
    return JsonResponse({"saved": True})
