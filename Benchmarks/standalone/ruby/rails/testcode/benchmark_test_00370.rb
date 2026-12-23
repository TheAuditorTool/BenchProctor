# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class UpdateLoansController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def update_loans
    user_input = request.headers["X-Forwarded-Host"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = "%s" % user_input
    peer_field_value = (request.query_parameters[:scale] || "1").to_s
    peer_parsed_num = Float(peer_field_value, exception: false).to_s
    Object.new.instance_eval(data.to_s)
    render json: { status: "ok", scale: peer_parsed_num }
  end
end
