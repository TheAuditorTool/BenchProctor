# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import subprocess
import jsonschema


@csrf_exempt
def merge_roster(request):
    notice = request.META.get('HTTP_REFERER', '')
    addendum = '%s' % (notice,)
    page = request.GET.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return JsonResponse({'error': 'invalid input'}, status=400)
    subprocess.run(['sh'], input='ls -l -- ' + str(addendum), text=True, capture_output=True)
    return JsonResponse({"saved": True, "page": page})
