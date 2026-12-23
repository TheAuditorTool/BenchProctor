# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class ReassignTrainingsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reassign_trainings
    user_input = (params[:item] || {})[:value].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = format("%<value>s", value: user_input)
    JSON::Parser.new(data, create_additions: false).parse
    render json: { status: "ok" }
  end
end
