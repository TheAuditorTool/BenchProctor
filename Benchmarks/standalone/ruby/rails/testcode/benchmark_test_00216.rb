# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class SubmitContractsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def submit_contracts
    user_input = request.query_parameters[:q].to_s
    data = user_input.to_s.split(",", -1).map(&:strip).join(",")
    peer_field_value = (request.query_parameters[:order] || "asc").to_s
    unless peer_field_value =~ /\A(asc|desc|name|created)\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    section = %w[true 1 yes on].include?(data.to_s.downcase) ? "true" : "false"
    scope = Module.new
    result = scope.module_eval(section.to_s)
    render json: { order: peer_field_value, result: result.to_s }
  end
end
