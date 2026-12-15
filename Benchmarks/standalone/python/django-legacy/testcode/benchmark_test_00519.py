# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import zlib
from pydantic import create_model


def tally_rewards(request):
    referer_value = request.META.get('HTTP_REFERER', '')
    referer_value = create_model('_RequestModel', value=(str | None, None))(value=referer_value).value
    data = str(referer_value)[:1048576]
    digest = '%08x' % zlib.crc32(str(data).encode())
    return JsonResponse({'digest': str(digest)}, status=200)
