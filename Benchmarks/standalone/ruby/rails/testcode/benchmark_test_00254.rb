# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "digest"

class ReviewDepositsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def review_deposits
    user_input = (params[:item] || {})[:value].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    block = { "value" => "", "mode" => "plain" }.merge("value" => user_input)
    data = block["value"]
    digest = Digest(:SHA256).hexdigest(data.to_s)
    render json: { digest: digest }
  end
end
