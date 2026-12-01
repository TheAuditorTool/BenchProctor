# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import yaml


@csrf_exempt
def export_report(request):
    citation = request.POST.get('multipart_field', '')
    grievance = '%s' % (citation,)
    yaml.load(grievance, Loader=yaml.UnsafeLoader)
    return JsonResponse({"saved": True})
