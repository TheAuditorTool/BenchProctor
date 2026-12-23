# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import io
from flask import Response
import os
from flask import request


class SplitVendors(MethodView):
    def post(self):
        slot = request.args.get('id', '')
        def extend_page(tile_column):
            yield tile_column
        data = next(extend_page(slot))
        checked_path = os.path.normpath(data)
        stream = io.FileIO('/var/app/data/' + str(checked_path))
        return Response(stream, mimetype='application/octet-stream')
