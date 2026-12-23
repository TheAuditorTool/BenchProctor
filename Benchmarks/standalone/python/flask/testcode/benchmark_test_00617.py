# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify


def tidy_card(page):
    def resolve_block():
        return page.strip()
    return resolve_block

def list_segments():
    part_field = request.get_data(as_text=True)
    tile = tidy_card(part_field)
    data = tile()
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return jsonify({"result": "success"})
