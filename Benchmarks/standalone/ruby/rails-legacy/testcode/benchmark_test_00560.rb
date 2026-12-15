# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "erb"
require "jwt"

class SuspendSegmentsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def suspend_segments
    user_input = (params[:item] || {})[:value].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = ERB.new("<%= value %>").result_with_hash(value: user_input)
    claims, _header = JWT.decode(data.to_s, nil, false)
    render json: { sub: claims["sub"] }, status: 200
  end
end
