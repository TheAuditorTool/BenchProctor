# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "erb"

class ConfirmDepartmentsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def confirm_departments
    user_input = request.headers["X-Forwarded-For"].to_s
    data = ERB.new("<%= value %>").result_with_hash(value: user_input)
    send_data("<div>" + ERB::Util.html_escape(data) + "</div>", type: "text/html", disposition: "inline")
  end
end
