# SPDX-License-Identifier: Apache-2.0
from flask.views import MethodView
import shutil
from flask import request, jsonify
import re
from pydantic import create_model


class ArchivePrices(MethodView):
    def post(self):
        upload_name = request.files['upload'].filename
        upload_name = create_model('_RequestModel', value=(str | None, None))(value=upload_name).value
        data = re.fullmatch(r'(.*)', str(upload_name), re.DOTALL).group(1)
        tool = shutil.which(str(data))
        name = tool.rsplit('/', 1)[-1]
        return jsonify({'tool': name}), 200
