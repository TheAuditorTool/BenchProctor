# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class ExtendAgreementsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def extend_agreements
    user_input = request.query_parameters[:q].to_s
    data, = user_input.to_s.partition("\0")
    peer_field_value = (request.headers["X-Weight"] || "2").to_s
    peer_parsed_num = Float(peer_field_value, exception: false).to_s
    scope = Module.new
    result = scope.module_eval(data.to_s)
    render json: { weight: peer_parsed_num, result: result.to_s }
  end
end
