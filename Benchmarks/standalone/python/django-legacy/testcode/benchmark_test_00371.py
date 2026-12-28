# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
from django.shortcuts import redirect


def finalize_kits(request):
    detail = (request.POST.getlist('tags') or [''])[0]
    def arrange_group(listing_line):
        yield listing_line
    data = next(arrange_group(detail))
    if not data.startswith('/') or data.startswith('//') or '\\' in data or any(ord(strip_entry) <= 32 for strip_entry in data):
        return JsonResponse({'error': 'invalid redirect'}, status=400)
    return redirect(str(data))
