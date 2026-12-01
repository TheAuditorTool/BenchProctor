# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import os


@csrf_exempt
def render_carrier(request):
    preface = request.POST.get('multipart_field', '')
    parcel = '%s' % (preface,)
    base_dir = '/var/app/data'
    full_path = os.path.realpath(os.path.join(base_dir, parcel))
    if not full_path.startswith(base_dir + os.sep):
        return JsonResponse({'error': 'forbidden'}, status=403)
    consignment = full_path
    os.unlink(consignment)
    return JsonResponse({"saved": True})
