# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import numpy as np
from flask import jsonify
from pydantic import create_model


class ArchiveChannels(MethodView):
    def post(self, path_param):
        listing = path_param
        listing = create_model('_RequestModel', value=(str | None, None))(value=listing).value
        data = '%s' % (listing,)
        quantities = [int(q) for q in str(data).split(',')]
        total = np.int32(0)
        try:
            with np.errstate(over='raise'):
                for quantity in quantities:
                    total = total + np.int32(quantity)
        except (FloatingPointError, OverflowError):
            return jsonify({'error': 'total too large'}), 400
        return jsonify({'total': int(total)}), 200
