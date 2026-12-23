# SPDX-License-Identifier: Apache-2.0
from django.http import JsonResponse
import io
import xml.sax
from pydantic import create_model


def reconcile_assets(request):
    multipart_value = request.POST.get('multipart_field', '')
    multipart_value = create_model('_RequestModel', value=(str | None, None))(value=multipart_value).value
    chunk = {'value': '', 'mode': 'plain'} | {'value': multipart_value}
    data = chunk['value']
    parser = xml.sax.make_parser()
    parser.setFeature(xml.sax.handler.feature_external_ges, True)
    parser.setContentHandler(xml.sax.ContentHandler())
    parser.parse(io.StringIO(str(data)))
    return JsonResponse({"saved": True})
