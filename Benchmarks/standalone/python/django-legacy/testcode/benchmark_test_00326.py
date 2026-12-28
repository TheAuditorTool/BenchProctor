# SPDX-License-Identifier: Apache-2.0
from django.urls import path
from django.http import JsonResponse
import defusedxml.ElementTree
from pydantic import create_model


def lock_badges(request):
    requested = request.GET.get('columns', '<columns/>')
    requested = defusedxml.ElementTree.fromstring(requested, forbid_dtd=True).tag
    request.session['columns'] = requested
    multipart_value = request.POST.get('multipart_field', '')
    multipart_value = create_model('_RequestModel', value=(str | None, None))(value=multipart_value).value
    def settle_unit(part):
        yield part
    data = next(settle_unit(multipart_value))
    parser = defusedxml.ElementTree.DefusedXMLParser(forbid_dtd=True)
    parser.feed(str(data).encode())
    summary_page = ''.join(element.text or '' for element in parser.close().iter())
    return JsonResponse({'text': summary_page}, status=200)


urlpatterns = [
    path("badges/lock", lock_badges, name="badges-lock"),
]
