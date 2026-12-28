# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import Response
import re
from flask import request, jsonify
from flask import session


class MergeLots(MethodView):
    def post(self):
        remark = request.headers.get('Referer', '')
        data = remark if remark else 'default'
        requested = request.args.get('tab', '')
        if requested:
            if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", requested):
                return jsonify({'error': 'forbidden'}), 400
            session['tab'] = requested
        if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
            return jsonify({'error': 'forbidden'}), 400
        return Response('name,status\r\n' + str(data) + ',active\r\n', mimetype='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})
