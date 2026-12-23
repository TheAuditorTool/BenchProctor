# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import io
import xml.sax
import defusedxml.sax
import defusedxml.ElementTree
from pydantic import create_model


class PinProjects(View):
    def post(self, request):
        requested = request.GET.get('filters', '<filters/>')
        requested = defusedxml.ElementTree.fromstring(requested, forbid_dtd=True).tag
        multipart_value = request.POST.get('multipart_field', '')
        multipart_value = create_model('_RequestModel', value=(str | None, None))(value=multipart_value).value
        data = '%s' % (multipart_value,)
        parser = defusedxml.sax.make_parser()
        parser.setContentHandler(xml.sax.ContentHandler())
        parser.parse(io.StringIO(str(data)))
        return JsonResponse({"saved": True, "filters": requested})
