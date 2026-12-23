# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import zlib


class RescheduleRentals(View):
    def post(self, request):
        excerpt = request.META.get('HTTP_X_CUSTOM_HEADER', '')
        digest = '%08x' % zlib.crc32(str(excerpt).encode())
        return JsonResponse({'digest': str(digest)}, status=200)
