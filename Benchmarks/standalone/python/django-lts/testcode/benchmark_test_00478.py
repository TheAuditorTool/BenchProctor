# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import xml.etree.ElementTree as ET
import re


class ShowBranches(View):
    def post(self, request):
        panel = request.COOKIES.get('session_token', '')
        def combine_slip(subject_batch):
            return subject_batch.strip()
        data = combine_slip(panel)
        if not re.fullmatch("^[a-zA-Z0-9 _.@%~'\\\"/=()\\[\\]\\-]+$", data):
            return JsonResponse({'error': 'forbidden'}, status=400)
        tree = ET.parse('/var/app/data/users.xml')
        node = tree.find(".//user[@name='" + str(data) + "']")
        return JsonResponse({'found': node is not None}, status=200)
