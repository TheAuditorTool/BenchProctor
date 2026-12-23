# SPDX-License-Identifier: Apache-2.0
import timeit
from flask import request, jsonify
from flask import session
import jsonschema


def reassign_prices(path_param):
    requested = request.args.get('zoom', '1.0')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    session['zoom'] = requested
    notice = path_param
    _request_doc = {'value': notice}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    notice = _request_doc['value']
    data = '%s' % (notice,)
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    timeit.timeit(stmt=str(data), number=1)
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/prices/reassign/<path:path_param>", view_func=reassign_prices, methods=["POST"])
