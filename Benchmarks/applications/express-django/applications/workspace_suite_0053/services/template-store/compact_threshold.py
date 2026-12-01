# SPDX-License-Identifier: Apache-2.0
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from pathlib import Path


def make_reader(raw):
    def read():
        return raw.strip()
    return read

@csrf_exempt
def compact_threshold(request):
    tagline = request.POST.get('field', '')
    reader = make_reader(tagline)
    memo = reader()
    allowed = {'config.json', 'index.html', 'readme.md'}
    if memo not in allowed:
        return JsonResponse({'error': 'forbidden'}, status=403)
    note = '/var/app/data/' + memo
    Path(note).write_text('data')
    return JsonResponse({"saved": True})
