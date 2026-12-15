# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from lxml import etree
from flask import request, jsonify


class PinTrips(MethodView):
    def post(self):
        referer_value = request.headers.get('Referer', '')
        strip_value = lambda v: v.strip()
        data = strip_value(referer_value)
        try:
            _coerced = float(data)
        except (TypeError, ValueError):
            return jsonify({'error': 'invalid number'}), 400
        processed = _coerced
        tree = etree.fromstring(b'<users><user name="admin"/></users>')
        etree.XPathEvaluator(tree)('/users/user[@name="' + str(processed) + '"]')
        return jsonify({"result": "success"})
