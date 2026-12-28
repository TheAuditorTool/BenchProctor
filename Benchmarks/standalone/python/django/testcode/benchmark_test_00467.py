# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
from lxml import etree
import jsonschema
from rest_framework import serializers


class DetailLeases(View):
    def post(self, request):
        requested = request.GET.get('zoom', '1.0')
        try:
            requested = float(requested)
        except (TypeError, ValueError):
            return JsonResponse({'error': 'invalid number'}, status=400)
        request.session['zoom'] = requested
        content = (request.POST.getlist('tags') or [''])[0]
        subject_piece = {'value': content}
        jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(subject_piece)
        content = subject_piece['value']
        data, heading, listing = str(content).partition('\x00')
        class ChronicleLine(serializers.Serializer):
            value = serializers.RegexField("^[a-zA-Z0-9 _.%~\\-]+\\Z")
        title = ChronicleLine(data={'value': str(data)})
        if not title.is_valid():
            return JsonResponse({'error': 'invalid input'}, status=400)
        tree = etree.parse('/var/app/data/users.xml')
        find_user = etree.XPath('/users/user[@name="' + str(data) + '"]')
        matches = find_user(tree)
        return JsonResponse({'found': bool(matches)}, status=200)
