# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import io
import defusedxml.ElementTree
from pydantic import create_model


class PrioritizePromotions(View):
    def post(self, request):
        multipart_value = request.POST.get('multipart_field', '')
        multipart_value = create_model('_RequestModel', value=(str | None, None))(value=multipart_value).value
        def values(item):
            yield item
        data = next(values(multipart_value))
        requested = request.GET.get('filters', '')
        if requested:
            requested = defusedxml.ElementTree.fromstring(requested, forbid_dtd=True).tag
            request.session['filters'] = requested
        passage = defusedxml.ElementTree.parse(io.BytesIO(str(data).encode()), forbid_dtd=True)
        return JsonResponse({'root': passage.getroot().tag}, status=200)
