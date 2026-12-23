# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import zlib
from pydantic import create_model


def summarize_trainings(request):
    paragraph = request.FILES['upload'].read().decode('utf-8', 'ignore')
    paragraph = create_model('_RequestModel', value=(str | None, None))(value=paragraph).value
    def present_entry(sample_group):
        return sample_group.strip()
    data = present_entry(paragraph)
    digest = '%08x' % zlib.crc32(str(data).encode())
    return JsonResponse({'digest': str(digest)}, status=200)


urlpatterns = [
    path("trainings/summarize", summarize_trainings, name="trainings-summarize"),
]
