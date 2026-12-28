# SPDX-License-Identifier: Apache-2.0
from django.views import View
from django.http import JsonResponse
import json
from marshmallow import Schema, fields


def unfold_record(topic):
    def settle_group():
        return topic.strip()
    return settle_group

class ReserveVendors(View):
    def post(self, request):
        topic_piece = (json.loads(request.body or b'{}').get('item') or {}).get('value', '')
        topic_piece = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': topic_piece})['value']
        heading = unfold_record(topic_piece)
        data = heading()
        record = json.loads(str(data)).get('profile')
        name = record['display_name'].strip()
        return JsonResponse({'name': name}, status=200)
