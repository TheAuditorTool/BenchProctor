# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class FinalizeFulfillmentsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def finalize_fulfillments
    user_input = (params[:item] || {})[:value].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    element = { value: user_input.to_s }
    data = element[:value]
    peer_field_value = (request.query_parameters[:ratio] || "0.5").to_s
    peer_parsed_num = Float(peer_field_value, exception: false).to_s
    scope = Module.new
    result = scope.module_eval(data.to_s)
    render json: { ratio: peer_parsed_num, result: result.to_s }
  end
end
