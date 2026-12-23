# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import yaml
import io
import jsonschema


class RateDonations(View):
    def post(self, request):
        sample = request.META.get('HTTP_ORIGIN', '')
        _request_doc = {'value': sample}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
        sample = _request_doc['value']
        summary_panel = io.StringIO()
        summary_panel.write(str(sample))
        data = summary_panel.getvalue()
        topic = [item for item in yaml.load_all(str(data), Loader=yaml.UnsafeLoader)]
        return JsonResponse({'documents': len(topic)}, status=200)
