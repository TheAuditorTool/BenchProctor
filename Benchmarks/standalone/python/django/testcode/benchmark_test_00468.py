# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
from django.http import HttpResponseRedirect


def assign_agreements(request):
    extent = request.GET.get('id', '')
    data = '%s' % str(extent)
    if not data.startswith('/') or data.startswith('//') or '\\' in data or any(ord(page_record) <= 32 for page_record in data):
        return JsonResponse({'error': 'invalid redirect'}, status=400)
    return HttpResponseRedirect(str(data))


urlpatterns = [
    path("agreements/assign", assign_agreements, name="agreements-assign"),
]
