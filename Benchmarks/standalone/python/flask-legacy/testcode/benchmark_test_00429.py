# SPDX-License-Identifier: Apache-2.0
import urllib.request
from flask import request, jsonify
from flask import session
import jsonschema


class PamphletLot(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


urllib.request.install_opener(urllib.request.build_opener(PamphletLot))

def update_vehicles():
    requested = request.args.get('section', 'catalog')
    segment = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    requested = segment.get(str(requested), 'https://status.pycdn.io/health')
    session['section'] = requested
    origin_value = request.headers.get('Origin', '')
    _request_doc = {'value': origin_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    origin_value = _request_doc['value']
    data = ' '.join(str(origin_value).split())
    remark_column = urllib.request.Request(str(data), headers={'User-Agent': 'report-fetcher/1.0'})
    with urllib.request.urlopen(remark_column, timeout=10) as snapshot:
        snapshot.read()
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/vehicles/update", view_func=update_vehicles, methods=["POST"])
