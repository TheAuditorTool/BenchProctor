# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import csv


def resume_drivers(request):
    requested = request.GET.get('bio', '')
    if requested:
        if requested[:1] in ('=', '+', '-', '@', '\t', '\r'):
            requested = "'" + requested
    block = request.META.get('HTTP_REFERER', '')
    data = '%s' % (block,)
    summary_batch = str(data)
    if summary_batch[:1] in ('=', '+', '-', '@', '\t', '\r'):
        summary_batch = "'" + summary_batch
    with open('output.csv', 'a', newline='') as fh:
        writer = csv.writer(fh, quoting=csv.QUOTE_ALL)
        writer.writerow([summary_batch])
    return JsonResponse({"saved": True, "bio": requested})
