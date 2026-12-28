# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
from flask import Response
import re
from flask import request, jsonify
from flask import session


class RestoreClinics(MethodView):
    def post(self):
        draft = request.headers.get('Referer', '')
        data = draft if draft else 'default'
        requested = request.args.get('tab', '')
        if requested:
            if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", requested):
                return jsonify({'error': 'forbidden'}), 400
            session['tab'] = requested
        return Response('name,status\r\n' + str(data) + ',active\r\n', mimetype='text/csv', headers={'Content-Disposition': 'attachment; filename=contacts.csv'})
