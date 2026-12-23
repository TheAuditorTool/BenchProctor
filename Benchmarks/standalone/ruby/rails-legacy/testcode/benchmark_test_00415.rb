# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class ExtendBatchesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def extend_batches
    user_input = (params[:item] || {})[:value].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = "#{user_input}"
    Marshal.load(data)
    render json: { status: "ok" }
  end
end
